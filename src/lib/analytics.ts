// Google Analytics 4. The tag itself is added by components/common/Analytics.tsx (production only).
// Never pass names, phone numbers or other form values here.
export const GA_ID = "G-JC7762C5M8";
/** Microsoft Clarity project: heatmaps and session recordings. */
export const CLARITY_ID = "zyifc8n4ln";

export function track(event: string, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.("event", event, params);
}
