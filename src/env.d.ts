/// <reference types="astro/client" />

interface Window {
  formaTrack?: (eventName: string, params?: Record<string, unknown>) => void;
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
}
