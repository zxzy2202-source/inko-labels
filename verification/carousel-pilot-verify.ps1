$ErrorActionPreference = 'Stop'
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$port = 9333
$profile = Join-Path $env:TEMP ("inko-carousel-" + [guid]::NewGuid().ToString('N'))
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
  $segment = [ArraySegment[byte]]::new($bytes)
  $socket.SendAsync($segment, [System.Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).GetAwaiter().GetResult() | Out-Null

  while ($true) {
    $buffer = New-Object byte[] 1048576
    $received = New-Object System.Collections.Generic.List[byte]
    do {
      $result = $socket.ReceiveAsync([ArraySegment[byte]]::new($buffer), [Threading.CancellationToken]::None).GetAwaiter().GetResult()
      if ($result.Count -gt 0) {
        for ($index = 0; $index -lt $result.Count; $index++) { $received.Add($buffer[$index]) }
      }
    } while (-not $result.EndOfMessage)
    $message = [Text.Encoding]::UTF8.GetString($received.ToArray()) | ConvertFrom-Json
    if ($message.id -eq $id) {
      if ($message.error) { throw $message.error.message }
      return $message.result
    }
  }
}

function Invoke-Js([string]$expression) {
  $response = Send-Cdp 'Runtime.evaluate' @{
    expression = $expression
    awaitPromise = $true
    returnByValue = $true
  }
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
  Start-Sleep -Milliseconds 1400
}

$inspectTarget = @'
(() => {
  const rect = (node) => node ? Object.fromEntries(["left","top","right","bottom","width","height"].map((key) => [key, Number(node.getBoundingClientRect()[key].toFixed(2))])) : null;
  const carousel = document.querySelector('[aria-roledescription="carousel"]');
  const heroSection = document.querySelector("h1")?.closest("section");
  const trust = heroSection?.nextElementSibling ?? null;
  const floating = document.querySelector('a[aria-label="Chat on WhatsApp"]')?.closest(".fixed");
  const overlap = trust && floating ? !(floating.getBoundingClientRect().right <= trust.getBoundingClientRect().left || floating.getBoundingClientRect().left >= trust.getBoundingClientRect().right || floating.getBoundingClientRect().bottom <= trust.getBoundingClientRect().top || floating.getBoundingClientRect().top >= trust.getBoundingClientRect().bottom) : false;
  const controls = carousel ? [...carousel.querySelectorAll("button")].map((node) => ({ label: node.getAttribute("aria-label"), current: node.getAttribute("aria-current"), rect: rect(node) })) : [];
  const activeSlide = carousel ? [...carousel.children].find((node) => node.getAttribute("aria-hidden") === "false") : null;
  const caption = carousel ? carousel.querySelector("span.text-xs")?.textContent?.trim() : null;
  const images = carousel ? [...carousel.querySelectorAll("img")].map((node) => ({ src: node.currentSrc || node.src, complete: node.complete, naturalWidth: node.naturalWidth, naturalHeight: node.naturalHeight })) : [];
  const h1 = document.querySelector("h1");
  return {
    viewport: { width: innerWidth, height: innerHeight },
    documentWidth: document.documentElement.scrollWidth,
    carouselCount: document.querySelectorAll('[aria-roledescription="carousel"]').length,
    carouselRect: rect(carousel),
    activeSlideAlt: activeSlide?.querySelector("img")?.alt ?? null,
    h1Rect: rect(h1),
    h1Text: h1?.textContent?.trim(),
    controls,
    current: controls.find((item) => item.current === "true")?.label ?? null,
    caption,
    images,
    productDetailCount: [...document.querySelectorAll("p")].filter((node) => node.textContent.trim() === "Product detail").length,
    trustRect: rect(trust),
    floatingRect: rect(floating),
    floatTrustOverlap: overlap,
    runtimeErrorCount: (window.__carouselErrors ?? []).length,
    consoleErrorCount: (window.__carouselConsoleErrors ?? []).length,
  };
})()
'@

$targetUrl = 'http://127.0.0.1:3001/products/oil-resistant-labels'
$fallbackUrl = 'http://127.0.0.1:3001/products/waterproof-condensation-resistant-labels'

try {
  Send-Cdp 'Page.enable' | Out-Null
  Send-Cdp 'Runtime.enable' | Out-Null
  Send-Cdp 'Log.enable' | Out-Null

  Send-Cdp 'Page.addScriptToEvaluateOnNewDocument' @{
    source = 'window.__carouselErrors = []; window.__carouselConsoleErrors = []; const originalConsoleError = console.error.bind(console); console.error = (...args) => { window.__carouselConsoleErrors.push(args.map(String).join(" ")); originalConsoleError(...args); }; window.addEventListener("error", (event) => window.__carouselErrors.push({ type: "error", message: event.message })); window.addEventListener("unhandledrejection", (event) => window.__carouselErrors.push({ type: "unhandledrejection", message: String(event.reason) }));'
  } | Out-Null

  Set-Viewport 1440 900 $false
  Open-Page $targetUrl
  $desktopInitial = Invoke-Js $inspectTarget
  Invoke-Js 'document.querySelector(`button[aria-label="Pause image rotation"]`)?.click(); document.querySelector(`button[aria-label="Show next image"]`)?.click(); true' | Out-Null
  Start-Sleep -Milliseconds 700
  $desktopAfterClick = Invoke-Js $inspectTarget

  Open-Page $targetUrl
  $autoBefore = Invoke-Js $inspectTarget
  Start-Sleep -Milliseconds 6500
  $autoAfter = Invoke-Js $inspectTarget

  Open-Page $targetUrl
  Invoke-Js 'document.querySelector(`[aria-roledescription="carousel"]`)?.dispatchEvent(new MouseEvent("mouseover", { bubbles: true })); true' | Out-Null
  $hoverBefore = Invoke-Js $inspectTarget
  Start-Sleep -Milliseconds 6500
  $hoverAfter = Invoke-Js $inspectTarget

  Open-Page $targetUrl
  Invoke-Js 'const carousel = document.querySelector(`[aria-roledescription="carousel"]`); carousel?.dispatchEvent(new MouseEvent("mouseover", { bubbles: true })); document.querySelector(`button[aria-label="Show next image"]`)?.focus(); carousel?.dispatchEvent(new MouseEvent("mouseout", { bubbles: true, relatedTarget: document.body })); true' | Out-Null
  $focusBefore = Invoke-Js $inspectTarget
  Start-Sleep -Milliseconds 6500
  $focusAfter = Invoke-Js $inspectTarget

  Send-Cdp 'Emulation.setEmulatedMedia' @{ features = @(@{ name = 'prefers-reduced-motion'; value = 'reduce' }) } | Out-Null
  Open-Page $targetUrl
  $reducedMotionBefore = Invoke-Js $inspectTarget
  Start-Sleep -Milliseconds 6500
  $reducedMotionAfter = Invoke-Js $inspectTarget
  Send-Cdp 'Emulation.setEmulatedMedia' @{ features = @() } | Out-Null

  Set-Viewport 390 844 $true
  Open-Page $targetUrl
  $mobile = Invoke-Js $inspectTarget

  $targetRuntimeErrorCount = Invoke-Js '(window.__carouselErrors ?? []).length'

  Set-Viewport 1440 900 $false
  Open-Page $fallbackUrl
  $fallback = Invoke-Js @'
(() => {
  const hero = [...document.querySelectorAll("section")].find((node) => node.querySelector("h1"));
  return {
    viewport: { width: innerWidth, height: innerHeight },
    documentWidth: document.documentElement.scrollWidth,
    carouselCount: document.querySelectorAll('[aria-roledescription="carousel"]').length,
    carouselControlCount: document.querySelectorAll('button[aria-label^="Show image"], button[aria-label="Show previous image"], button[aria-label="Show next image"], button[aria-label="Pause image rotation"], button[aria-label="Resume image rotation"]').length,
    heroImageCount: hero ? hero.querySelectorAll("img").length : null,
    heroImageLoaded: hero ? [...hero.querySelectorAll("img")].map((img) => ({ complete: img.complete, naturalWidth: img.naturalWidth })) : [],
    runtimeErrorCount: (window.__carouselErrors ?? []).length,
    consoleErrorCount: (window.__carouselConsoleErrors ?? []).length,
  };
})()
'@

  $fallbackRuntimeErrorCount = Invoke-Js '(window.__carouselErrors ?? []).length'

  [pscustomobject]@{
    desktopInitial = $desktopInitial
    desktopAfterClick = $desktopAfterClick
    autoBefore = $autoBefore
    autoAfter = $autoAfter
    hoverBefore = $hoverBefore
    hoverAfter = $hoverAfter
    focusBefore = $focusBefore
    focusAfter = $focusAfter
    reducedMotionBefore = $reducedMotionBefore
    reducedMotionAfter = $reducedMotionAfter
    mobile = $mobile
    fallback = $fallback
    runtimeErrorCounts = [pscustomobject]@{
      target = $targetRuntimeErrorCount
      fallback = $fallbackRuntimeErrorCount
    }
  } | ConvertTo-Json -Depth 20
} finally {
  try { $socket.Dispose() } catch {}
  try { Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue } catch {}
  Start-Sleep -Milliseconds 300
}
