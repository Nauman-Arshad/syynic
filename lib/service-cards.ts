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

/** Tone rotation shared by the home section and /services: mostly white, navy as the accent. */
const rotation: readonly ServiceTone[] = ["light", "dark", "light"];

/**
 * One tone per service, in order. The highlighted service is always "lime" (the
 * pale blue card with the chart); the rest cycle white, navy, white (the
 * highlighted card does not advance the cycle).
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
