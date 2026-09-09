import React from "react";

const tones = {
  light:
    "bg-gradient-to-b from-[#FCFCFC] to-[#F3F4F4] text-ink ring-1 ring-black/[.035] shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_1px_2px_rgba(16,24,40,.05),0_18px_34px_-22px_rgba(16,24,40,.5)]",
  lime: "bg-lime-300 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,.55),0_26px_48px_-30px_rgba(120,160,60,.8)]",
  dark: "bg-slate2 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.12),0_26px_48px_-30px_rgba(12,24,26,.8)]",
  teal: "bg-[#465F5F] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.14),0_26px_48px_-30px_rgba(20,40,40,.75)]",
} as const;

/** The page's soft neumorphic card, in the four tones the home page uses. */
export function Card({
  tone = "light",
  className = "",
  children,
  as: Tag = "div",
}: {
  tone?: keyof typeof tones;
  className?: string;
  children: React.ReactNode;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={`rounded-[20px] p-[1.4rem] transition-all duration-500 ease-smooth hover:-translate-y-[4px] ${tones[tone]} ${className}`}
    >
      {children}
    </Tag>
  );
}
