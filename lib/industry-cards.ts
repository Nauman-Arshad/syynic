import { HeartPulse, Landmark, Plane, Rocket, ShoppingCart, Truck, type LucideIcon } from "lucide-react";
import type { IndustryIcon } from "@/content/industries";

/** One lucide glyph per industry, used in the navigation menus. */
export const industryIcons: Record<IndustryIcon, LucideIcon> = {
  health: HeartPulse,
  finance: Landmark,
  travel: Plane,
  saas: Rocket,
  ecommerce: ShoppingCart,
  logistics: Truck,
};
