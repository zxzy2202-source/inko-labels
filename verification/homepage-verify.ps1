$ErrorActionPreference = 'Stop'
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$port = 9444
$profile = Join-Path $env:TEMP ("inko-home-" + [guid]::NewGuid().ToString('N'))
$process = Start-Process -FilePath $edge -ArgumentList @(
  '--headless=new',
  "--remote-debugging-port=$port",
  "--user-data-dir=$profile",
  '--disable-gpu',
  '--no-first-run',
  '--no-default-browser-check',
  'about:blank'
) -WindowStyle Hidden -PassThru

function Get-DebugPage {
  for ($attempt = 0; $attempt -lt 40; $attempt++) {
    try {
      $pages = Invoke-RestMethod -UseBasicParsing "http://127.0.0.1:$port/json/list"
      $page = $pages | Where-Object { $_.type -eq 'page' } | Select-Object -First 1
      if ($page) { return $page }
    } catch {}
    Start-Sleep -Milliseconds 200
  }
  throw 'Edge debugging endpoint unavailable.'
}

$page = Get-DebugPage
$socket = [System.Net.WebSockets.ClientWebSocket]::new()
$socket.ConnectAsync([uri]$page.webSocketDebuggerUrl, [Threading.CancellationToken]::None).GetAwaiter().GetResult() | Out-Null
$script:messageId = 0

function Send-Cdp([string]$method, [hashtable]$params = @{}) {
  $script:messageId++
  $id = $script:messageId
  $payload = @{ id = $id; method = $method; params = $params } | ConvertTo-Json -Depth 20 -Compress
  $bytes = [Text.Encoding]::UTF8.GetBytes($payload)
  $socket.SendAsync([ArraySegment[byte]]::new($bytes), [System.Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).GetAwaiter().GetResult() | Out-Null

  while ($true) {
    $buffer = New-Object byte[] 1048576
    $received = New-Object System.Collections.Generic.List[byte]
    do {
      $result = $socket.ReceiveAsync([ArraySegment[byte]]::new($buffer), [Threading.CancellationToken]::None).GetAwaiter().GetResult()
      for ($index = 0; $index -lt $result.Count; $index++) { $received.Add($buffer[$index]) }
    } while (-not $result.EndOfMessage)
    $message = [Text.Encoding]::UTF8.GetString($received.ToArray()) | ConvertFrom-Json
    if ($message.id -eq $id) {
      if ($message.error) { throw $message.error.message }
      return $message.result
    }
  }
}

function Invoke-Js([string]$expression) {
  $response = Send-Cdp 'Runtime.evaluate' @{ expression = $expression; awaitPromise = $true; returnByValue = $true }
  if ($response.exceptionDetails) { throw $response.exceptionDetails.text }
  return $response.result.value
}

function Set-Viewport([int]$width, [int]$height, [bool]$mobile) {
  Send-Cdp 'Emulation.setDeviceMetricsOverride' @{
    width = $width
    height = $height
    deviceScaleFactor = 1
    mobile = $mobile
    screenWidth = $width
    screenHeight = $height
  } | Out-Null
}

function Open-Page([string]$url) {
  Send-Cdp 'Page.navigate' @{ url = $url } | Out-Null
  Start-Sleep -Milliseconds 1800
}

$inspect = @'
(() => {
  const router = document.querySelector('#project-router');
  const rect = (node) => node ? Object.fromEntries(['left','top','right','bottom','width','height'].map((key) => [key, Number(node.getBoundingClientRect()[key].toFixed(2))])) : null;
  const buttons = router ? [...router.querySelectorAll('button')].map((node) => ({ text: node.textContent.trim(), pressed: node.getAttribute('aria-pressed'), rect: rect(node) })) : [];
  const links = router ? [...router.querySelectorAll('a')].map((node) => ({ text: node.textContent.trim().replace(/\s+/g, ' '), href: node.getAttribute('href'), rect: rect(node) })) : [];
  const images = router ? [...router.querySelectorAll('img')].map((node) => ({ alt: node.alt, complete: node.complete, naturalWidth: node.naturalWidth, rect: rect(node) })) : [];
  const checkboxes = [...document.querySelectorAll('input[type="checkbox"]')];
  const allRects = router ? [...router.querySelectorAll('button, a, h2, h3, p')].map(rect).filter(Boolean) : [];
  return {
    url: location.href,
    viewport: { width: innerWidth, height: innerHeight },
    documentWidth: document.documentElement.scrollWidth,
    routerCount: document.querySelectorAll('#project-router').length,
    routerRect: rect(router),
    buttons,
    routeTitles: links.slice(0, 4).map((item) => item.text),
    statusHrefs: links.slice(4).map((item) => item.href),
    images,
    checkboxCount: checkboxes.length,
    checkedCount: checkboxes.filter((node) => node.checked).length,
    outOfViewportCount: allRects.filter((item) => item.left < 0 || item.right > innerWidth).length,
    runtimeErrorCount: (window.__homeErrors ?? []).length,
    consoleErrorCount: (window.__homeConsoleErrors ?? []).length,
  };
})()
'@

try {
  Send-Cdp 'Page.enable' | Out-Null
  Send-Cdp 'Runtime.enable' | Out-Null
  Send-Cdp 'Page.addScriptToEvaluateOnNewDocument' @{
    source = 'window.__homeErrors = []; window.__homeConsoleErrors = []; const originalConsoleError = console.error.bind(console); console.error = (...args) => { window.__homeConsoleErrors.push(args.map(String).join(" ")); originalConsoleError(...args); }; window.addEventListener("error", (event) => window.__homeErrors.push(event.message)); window.addEventListener("unhandledrejection", (event) => window.__homeErrors.push(String(event.reason)));'
  } | Out-Null

  Set-Viewport 1440 900 $false
  Open-Page 'http://127.0.0.1:3001/'
  $desktopBefore = Invoke-Js $inspect
  Invoke-Js 'document.querySelector(`#project-router button:nth-of-type(2)`)?.click(); true' | Out-Null
  Start-Sleep -Milliseconds 300
  $desktopAfterSwitch = Invoke-Js $inspect
  Invoke-Js 'const checkbox = document.querySelector(`input[type="checkbox"]`); checkbox?.click(); true' | Out-Null
  $desktopAfterCheck = Invoke-Js $inspect

  Set-Viewport 390 844 $true
  Open-Page 'http://127.0.0.1:3001/'
  Invoke-Js 'window.scrollTo(0, 3000); true' | Out-Null
  Start-Sleep -Milliseconds 1800
  $mobileBefore = Invoke-Js $inspect
  Invoke-Js 'document.querySelector(`#project-router button:nth-of-type(2)`)?.click(); window.scrollTo(0, 3000); true' | Out-Null
  Start-Sleep -Milliseconds 1800
  $mobileAfterSwitch = Invoke-Js $inspect

  Set-Viewport 1440 900 $false
  $contactChecks = @()
  foreach ($case in @(
    @{ key = 'artwork-ready'; context = 'Artwork%20Ready%20Label%20Project'; label = 'Artwork-ready label project'; submit = 'Submit artwork-ready brief' },
    @{ key = 'material-guidance'; context = 'Label%20Material%20Guidance'; label = 'Label material guidance'; submit = 'Submit material review brief' },
    @{ key = 'construction-comparison'; context = 'Label%20Construction%20Comparison'; label = 'Label construction comparison'; submit = 'Submit comparison brief' }
  )) {
    Open-Page ("http://127.0.0.1:3001/contact?preset={0}&context={1}&sourcePage=%2F#project-form" -f $case.key, $case.context)
    $check = Invoke-Js @'
(() => {
  const form = document.querySelector('#project-form');
  return {
    url: location.href,
    loadedLabel: form?.querySelector('h2')?.textContent?.trim() ?? null,
    submitLabel: form?.querySelector('button[type="submit"]')?.textContent?.trim() ?? null,
    messageLength: form?.querySelector('textarea[name="message"]')?.value?.length ?? 0,
    projectContext: form?.querySelector('input[name="projectContext"]')?.value ?? null,
    sourcePage: form?.querySelector('input[name="sourcePage"]')?.value ?? null,
    runtimeErrorCount: (window.__homeErrors ?? []).length,
    consoleErrorCount: (window.__homeConsoleErrors ?? []).length,
  };
})()
'@
    $contactChecks += [pscustomobject]@{ expectedLabel = $case.label; expectedSubmit = $case.submit; actual = $check }
  }

  Open-Page 'http://127.0.0.1:3001/es'
  $spanish = Invoke-Js @'
(() => ({
  url: location.href,
  viewport: { width: innerWidth, height: innerHeight },
  documentWidth: document.documentElement.scrollWidth,
  routerCount: document.querySelectorAll('#project-router').length,
  hasChooser: document.body.innerText.includes('Etiquetas por industria'),
  hasApplications: document.body.innerText.includes('Etiquetas para aplicaciones de envase habituales'),
  runtimeErrorCount: (window.__homeErrors ?? []).length,
  consoleErrorCount: (window.__homeConsoleErrors ?? []).length,
}))()
'@

  [pscustomobject]@{
    desktopBefore = $desktopBefore
    desktopAfterSwitch = $desktopAfterSwitch
    desktopAfterCheck = $desktopAfterCheck
    mobileBefore = $mobileBefore
    mobileAfterSwitch = $mobileAfterSwitch
    contactChecks = $contactChecks
    spanish = $spanish
  } | ConvertTo-Json -Depth 20
} finally {
  try { $socket.Dispose() } catch {}
  try { Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue } catch {}
}
