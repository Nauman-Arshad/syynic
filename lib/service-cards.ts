import {
  Atom,
  Bot,
  BrainCircuit,
  Cloud,
  CodeXml,
  Globe,
  PenTool,
  Plug,
  RefreshCw,
  Rocket,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon } from "@/content/services";

/** One lucide glyph per service card, shared by the home section and /services. */
export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  workflow: Workflow,
  bot: Bot,
  code: CodeXml,
  rocket: Rocket,
  globe: Globe,
  smartphone: Smartphone,
  cloud: Cloud,
  refresh: RefreshCw,
  brain: BrainCircuit,
  atom: Atom,
  plug: Plug,
  pen: PenTool,
};

export type ServiceTone = "light" | "teal" | "dark" | "lime";

/** Tone rotation shared by the home section and /services. */
const rotation: readonly ServiceTone[] = ["light", "teal", "dark"];

/**
 * One tone per service, in order. The highlighted service is always lime; the
 * rest cycle through the page's light, teal, and dark cards (the lime card does
 * not advance the cycle), so no row of three repeats a colour.
 */
export function serviceTones(list: readonly object[]): ServiceTone[] {
  let n = 0;
  return list.map((s) => {
    const highlighted = "highlighted" in s && (s as { highlighted?: boolean }).highlighted === true;
    return highlighted ? "lime" : rotation[n++ % rotation.length];
  });
}

/** Whether a tone needs white text. */
export const isDarkTone = (tone: ServiceTone) => tone === "teal" || tone === "dark";
