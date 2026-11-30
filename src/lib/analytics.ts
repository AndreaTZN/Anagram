// GA4 reads Consent Mode signals itself, so events are pushed regardless of
// consent — the same contract as GtmPageView. GTM forwards each event to GA4.
export function trackEvent(event: string, params: Record<string, string> = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
