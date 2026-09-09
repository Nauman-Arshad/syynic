import React from "react";
import { Reveal } from "./Reveal";

/**
 * Static question/answer list for inner pages (the home FAQ is the animated
 * accordion). Each Reveal is the <div> group directly inside the <dl>, so the
 * list stays valid: dl > div > dt + dd.
 */
export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <dl className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
      {items.map((f, i) => (
        <Reveal
          key={f.q}
          delay={i * 0.05}
          className="h-full rounded-[16px] bg-gradient-to-b from-[#FAFAFA] to-[#EFF0F0] p-[1.2rem] ring-1 ring-black/[.05] shadow-[inset_0_1px_0_#fff,0_12px_26px_-16px_rgba(0,0,0,.4)]"
        >
          <dt className="text-[0.9375rem] font-medium tracking-[-0.008em] text-ink">{f.q}</dt>
          <dd className="mt-[0.5rem] text-[0.875rem] leading-[1.55] text-ink/65">{f.a}</dd>
        </Reveal>
      ))}
    </dl>
  );
}
