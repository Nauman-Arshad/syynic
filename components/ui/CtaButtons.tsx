import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { links } from "@/lib/site";

/** Primary "book a call" button plus an optional secondary link, in page tone. */
export function CtaButtons({
  primary = "Book a Discovery Call",
  href = links.bookCall,
  secondary,
  onDark = false,
  className = "",
}: {
  primary?: string;
  /** Primary destination; defaults to the Calendly discovery call. */
  href?: string;
  secondary?: { label: string; href: string };
  onDark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-x-[1rem] gap-y-4 ${className}`}>
      <a
        href={href}
        className={`inline-flex items-center gap-[0.45rem] rounded-full px-[1.4rem] py-[0.7rem] text-[0.9375rem] font-semibold transition-all duration-300 ease-smooth hover:-translate-y-[2px] active:translate-y-0 ${
          onDark
            ? "bg-accent-500 text-white shadow-accentGlow hover:bg-accent-400"
            : "bg-accent-600 text-white shadow-accentGlow hover:bg-accent-700"
        }`}
      >
        {primary}
        <ArrowUpRight className="h-[0.8rem] w-[0.8rem]" strokeWidth={2.4} />
      </a>
      {secondary && (
        <Link
          href={secondary.href}
          className={`text-[0.875rem] font-medium transition-colors ${
            onDark ? "text-white/85 hover:text-white" : "text-ink hover:text-accent-700"
          }`}
        >
          {secondary.label}
        </Link>
      )}
    </div>
  );
}
