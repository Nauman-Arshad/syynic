/**
 * Centralised image sources.
 *
 * Photography is served from Unsplash (free licence, https://unsplash.com/license)
 * at full resolution; next/image downsizes it per screen, so it stays sharp on
 * retina displays. The host is already allowed in next.config.js and the CSP.
 * Swap any entry for your own photo (a /public path works too) and every page
 * that uses it follows.
 */

/**
 * Project images from the Upwork portfolio, stored in /public/images/work.
 * Upwork only serves these at 690 x 518 (4:3), so pages show them at 4:3 and
 * no wider than about 680px; replace a file with a larger export of the same
 * name to sharpen it everywhere.
 */
export const work = {
  cultureShift: "/images/work/culture-shift.png",
  cardex: "/images/work/cardex.png",
  irevise: "/images/work/irevise.png",
  bodygood: "/images/work/bodygood.png",
  zarlo: "/images/work/zarlo.png",
  prospectingAgent: "/images/work/prospecting-agent.png",
  bgsEmail: "/images/work/bgs-email.png",
  prospectDesk: "/images/work/prospect-desk.png",
  autohdr: "/images/work/autohdr.png",
  telehealth: "/images/work/telehealth.png",
  mysmsf: "/images/work/mysmsf.png",
  sousChef: "/images/work/sous-chef.jpg",
  teleport: "/images/work/teleport.png",
} as const;

const unsplash = (id: string, width = 2000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

export const photos = {
  /* ---------------------------------------------------------- home page */
  hero: unsplash("photo-1521737604893-d14cc237f11d", 2400), // small team working around a table
  whyUs: unsplash("photo-1556761175-b413da4baf72"), // team at desks in a bright loft office

  /* ------------------------------------------------ case studies, projects */
  retail: unsplash("photo-1556740738-b6a63e27c4df"), // shop assistant with a tablet at the counter
  warehouse: unsplash("photo-1586528116311-ad8dd3c8310d"), // warehouse floor stacked with parcels
  analytics: unsplash("photo-1460925895917-afdab827c52f"), // laptop showing an analytics dashboard
  clinic: unsplash("photo-1629909613654-28e377c37b09"), // bright, modern dental clinic
  finance: unsplash("photo-1551288049-bebda4e38f71"), // financial charts on a screen
  teamLaptop: unsplash("photo-1531545514256-b1400bc00f31"), // team gathered round a laptop

  /* ------------------------------------------------------------- services */
  workflow: unsplash("photo-1519389950473-47ba0277781c"), // overhead view of a team's laptops
  agents: unsplash("photo-1517245386807-bb43f82c33c4"), // two people talking through a build
  codeDesk: unsplash("photo-1498050108023-c5249f4df085"), // code on a laptop at a tidy desk
  presentation: unsplash("photo-1556761175-5973dc0f32e7"), // product demo in a loft office
  codeClose: unsplash("photo-1517694712202-14dd9538aa97"), // close-up of code on a laptop
  pairing: unsplash("photo-1531482615713-2afd69097998"), // two colleagues working at a laptop
  infra: unsplash("photo-1573164713988-8665fc963095"), // engineer in a lit server room
  codeDark: unsplash("photo-1555066931-4365d14bab8c"), // code on a dark monitor
  workshop: unsplash("photo-1522071820081-009f0129c71c"), // team working together on laptops
  laughing: unsplash("photo-1522202176988-66273c2fd55f"), // team laughing over laptops
  office: unsplash("photo-1551434678-e076c223a692"), // people working at their computers
  whiteboard: unsplash("photo-1552664730-d307ca884978"), // sticky-note planning session
} as const;
