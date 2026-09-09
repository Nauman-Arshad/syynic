import React from "react";
import { Star } from "lucide-react";

export function Stars({
  count = 5,
  size = 15,
  className = "",
}: {
  count?: number;
  size?: number;
  className?: string;
}) {
  return (
    <div role="img" className={`flex items-center gap-[3px] ${className}`} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} width={size} height={size} className="fill-[#F5B400] text-[#F5B400]" strokeWidth={1} />
      ))}
    </div>
  );
}
