"use client";

import React from "react";
import { isBookingLink, loadCalendly } from "@/lib/calendly";

/**
 * Turns every link to the Calendly event into a popup booking widget.
 *
 * Mounted once in the root layout. The widget is fetched the first time a
 * visitor hovers, focuses, or clicks a booking link, so it never blocks the
 * page. The anchors keep their real href, so the scheduling page still opens
 * when the widget is blocked or has not loaded yet.
 */
export function CalendlyPopup() {
  React.useEffect(() => {
    const warm = (e: Event) => {
      if (isBookingLink(e.target)) loadCalendly().catch(() => {});
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = isBookingLink(e.target);
      if (!a) return;
      e.preventDefault();
      loadCalendly()
        .then(() => window.Calendly?.initPopupWidget({ url: a.href }))
        .catch(() => window.open(a.href, "_blank", "noopener"));
    };
    document.addEventListener("pointerenter", warm, true);
    document.addEventListener("focusin", warm);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("pointerenter", warm, true);
      document.removeEventListener("focusin", warm);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
