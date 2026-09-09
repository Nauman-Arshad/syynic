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
        className={`inline-flex items-center gap-[0.45rem] rounded-full px-[1.4rem] py-[0.68rem] text-[0.875rem] font-medium transition-all duration-300 ease-smooth hover:-translate-y-[2px] active:translate-y-0 ${
          onDark
            ? "bg-lime-300 text-ink shadow-[0_14px_30px_-12px_rgba(146,193,49,.9)] hover:bg-lime-200"
            : "bg-ink text-white shadow-[0_16px_34px_-16px_rgba(0,0,0,.85)] hover:shadow-[0_24px_46px_-18px_rgba(0,0,0,.9)]"
        }`}
      >
        {primary}
        <ArrowUpRight className="h-[0.8rem] w-[0.8rem]" strokeWidth={2.4} />
      </a>
      {secondary && (
        <Link
          href={secondary.href}
          className={`text-[0.875rem] font-medium transition-colors ${
            onDark ? "text-white/85 hover:text-white" : "text-ink hover:text-ink/70"
          }`}
        >
          {secondary.label}
        </Link>
      )}
    </div>
  );
}
