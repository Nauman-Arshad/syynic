/**
 * Centralised image sources.
 *
 * Section artwork lives in /public/images and is referenced by path; every
 * <Image> that uses it renders with `fill`, so no intrinsic size is needed.
 * The avatars are still Unsplash CDN assets with explicit width/height/quality.
 */

export const images = {
  /* ------------------------------------------------------- 3 step bento  */
  stepOne: "/images/steps/step-1.jpg",
  stepTwo: "/images/steps/step-2.jpg",
  stepThree: "/images/steps/step-3.jpg",

  /* ---------------------------------------------------------- audio grid */
  audio: [
    "/images/audio/demo-1.jpg",
    "/images/audio/demo-2.jpg",
    "/images/audio/demo-3.jpg",
    "/images/audio/demo-4.jpg",
  ],
} as const;

/** Square, face-cropped avatars. */
export const avatar = (id: string, size = 160) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=faces&w=${size}&h=${size}&q=80`;

export const faces = {
  a: avatar("photo-1507003211169-0a1dd7228f2d"),
  b: avatar("photo-1500648767791-00dcc994a43e"),
  c: avatar("photo-1472099645785-5658abf4ff4e"),
  d: avatar("photo-1494790108377-be9c29b29330"),
  e: avatar("photo-1560250097-0b93528c311a"),
  f: avatar("photo-1573497019940-1c28c88b4f3e"),
  g: avatar("photo-1607746882042-944635dfe10e"),
  h: avatar("photo-1599566150163-29194dcaad36"),
  i: avatar("photo-1580489944761-15a19d654956"),
  j: avatar("photo-1519085360753-af0119f7cbe7"),
  k: avatar("photo-1544005313-94ddf0286df2"),
  l: avatar("photo-1438761681033-6461ffad8d80"),
} as const;
