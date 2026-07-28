export type AnalyticsProperties = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function pushAnalyticsEvent(event: string, properties: AnalyticsProperties = {}) {
  if (typeof window === "undefined") return;

  window.dataLayer ??= [];
  window.dataLayer.push({ event, ...properties });
}
