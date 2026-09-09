"use client";

import { calendly } from "@/lib/site";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (opts: { url: string }) => void;
      initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void;
    };
  }
}

const CSS = "https://assets.calendly.com/assets/external/widget.css";
const JS = "https://assets.calendly.com/assets/external/widget.js";

let loading: Promise<void> | null = null;

/**
 * Loads Calendly's widget on demand. Nothing from calendly.com is requested
 * until a visitor is about to book (hover, focus, or click on a booking link,
 * or the inline scheduler mounts), which keeps the third-party stylesheet out
 * of the critical path and its cookie off pages where it is not needed.
 */
export function loadCalendly(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.Calendly) return Promise.resolve();
  if (loading) return loading;

  loading = new Promise<void>((resolve, reject) => {
    if (!document.querySelector(`link[href="${CSS}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = CSS;
      document.head.appendChild(link);
    }
    const script = document.createElement("script");
    script.src = JS;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loading = null;
      reject(new Error("Calendly widget failed to load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

/** True when an anchor points at the configured Calendly event. */
export function isBookingLink(el: EventTarget | null): HTMLAnchorElement | null {
  const a = (el as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  return a && a.href.startsWith(calendly.url) ? a : null;
}
