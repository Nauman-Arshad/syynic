import { photos } from "@/lib/images";
import type { HomePage } from "@/lib/cms/types";
import { hero, heroPhotoAlt, heroProof, heroStrip } from "./hero";
import { steps } from "./steps";
import { whyUs, whyUsPhoto } from "./why-us";
import { faqs } from "./faqs";

/*
 * Default copy for the home page, gathered into the same shape as the "Home
 * page" document in Sanity. The site shows this until Sanity is connected.
 */
export const home: HomePage = {
  hero: { ...hero, image: photos.hero, imageAlt: heroPhotoAlt },
  heroProof,
  heroStrip: heroStrip.map((s) => s.copy),
  steps,
  whyUs,
  whyUsPhoto: { ...whyUsPhoto, image: photos.whyUs },
  faqs,
};
