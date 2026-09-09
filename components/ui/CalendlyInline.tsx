"use client";

import React from "react";
import { calendlyUrl } from "@/lib/site";
import { loadCalendly } from "@/lib/calendly";

/**
 * Inline Calendly scheduler. Loads the widget once the section scrolls into
 * view (so nothing from calendly.com, cookies included, is requested by
 * visitors who only read the page) and initialises it explicitly, so it also
 * works after client-side navigation. Shows a plain link until the scheduler
 * is ready or if it fails to load.
 */
export function CalendlyInline({ className = "" }: { className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [state, setState] = React.useState<"loading" | "ready" | "failed">("loading");

  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return setInView(true);
    const io = new IntersectionObserver(
      (entries) => entries.some((e) => e.isIntersecting) && (setInView(true), io.disconnect()),
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (!inView) return;
    let cancelled = false;
    loadCalendly()
      .then(() => {
        if (cancelled || !ref.current || !window.Calendly) return;
        ref.current.innerHTML = "";
        window.Calendly.initInlineWidget({ url: calendlyUrl, parentElement: ref.current });
        setState("ready");
      })
      .catch(() => !cancelled && setState("failed"));
    return () => {
      cancelled = true;
    };
  }, [inView]);

  return (
    <div className={`overflow-hidden rounded-[16px] bg-white ring-1 ring-black/[.05] ${className}`}>
      {state !== "ready" && (
        <p className="p-6 text-center text-[0.875rem] text-ink/65">
          {state === "failed" ? "The scheduler could not load." : "Loading the scheduler…"}{" "}
          <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline-offset-4 hover:underline">
            Open it in a new tab
          </a>
        </p>
      )}
      <div ref={ref} style={{ minWidth: "320px", height: state === "ready" ? "700px" : 1 }} />
    </div>
  );
}
