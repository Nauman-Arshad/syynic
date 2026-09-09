"use client";

import React from "react";
import Image from "next/image";
import { marqueeRows } from "@/content/marquee";

const toneClass = {
  white:
    "bg-white text-ink ring-1 ring-black/[.05] shadow-[0_1px_2px_rgba(16,24,40,.04),0_16px_30px_-24px_rgba(16,24,40,.45)]",
  lime: "bg-lime-300 text-ink shadow-[0_16px_30px_-24px_rgba(120,160,60,.85)]",
  teal: "bg-[#3D5252] text-white shadow-[0_16px_30px_-24px_rgba(20,40,40,.9)]",
} as const;

function Chip({
  text,
  face,
  tone,
}: {
  text: string;
  face: string;
  tone: keyof typeof toneClass;
}) {
  return (
    <li
      className={`flex shrink-0 items-center gap-[0.45rem] rounded-full py-[0.28rem] pl-[0.28rem] pr-[0.8rem] ${toneClass[tone]}`}
    >
      <span className="relative inline-block h-[1.35rem] w-[1.35rem] shrink-0 overflow-hidden rounded-full ring-1 ring-black/10">
        <Image src={face} alt="" fill sizes="26px" className="object-cover" />
      </span>
      <span className="whitespace-nowrap text-[0.75rem] leading-none">{text}</span>
      <span
        className={`text-[0.875rem] font-bold leading-none ${
          tone === "teal" ? "text-white/70" : "text-ink/45"
        }`}
        aria-hidden
      >
        &rdquo;
      </span>
    </li>
  );
}

const OFFSETS = ["-ml-[6%]", "-ml-[22%]", "-ml-[13%]"];

/**
 * Three offset rows of quote chips drifting in alternating directions. Each row
 * renders its chips twice inside one animated track, so the -50% translate loops
 * seamlessly. Hovering the row pauses it.
 */
export function QuoteMarquee() {
  return (
    <section aria-label="What customers say" className="bg-page py-[28px]">
      <div className="marquee-mask flex flex-col gap-[0.55rem] overflow-hidden">
        {marqueeRows.map((row, i) => (
          <div
            key={i}
            className={`marquee-track flex ${OFFSETS[i]}`}
            style={{ "--marquee-duration": `${54 + i * 10}s` } as React.CSSProperties}
          >
            <div
              className={`flex w-max ${i === 1 ? "animate-marquee-reverse" : "animate-marquee"}`}
              style={{ willChange: "transform" }}
            >
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1} className="flex w-max items-center gap-[0.55rem] pr-[0.55rem]">
                  {row.map((c, j) => (
                    <Chip key={`${copy}-${j}`} {...c} />
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
