/**
 * Centralised image sources.
 *
 * Photography is served from Unsplash (free licence, https://unsplash.com/license)
 * at full resolution; next/image downsizes it per screen, so it stays sharp on
 * retina displays. The host is already allowed in next.config.js and the CSP.
 * Swap any entry for your own photo (a /public path works too) and every page
 * that uses it follows.
 */

const unsplash = (id: string, width = 2000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

/**
 * One photo per case study and portfolio project, chosen to match each
 * brand's field (trading cards for CARDEX, interiors for AutoHDR, and so on).
 * All are free-licence Unsplash photos at 2,400px+ so they stay sharp in
 * full-width banners.
 */
export const work = {
  cultureShift: unsplash("photo-1622675205169-901710ac8643"), // team meeting round a laptop
  cardex: unsplash("photo-1616196334218-caffdc9b2317"), // hand holding a fan of trading cards
  irevise: unsplash("photo-1541178735493-479c1a27ed24"), // student working at a laptop
  bodygood: unsplash("photo-1758691462743-f9fc9e430d39"), // doctor consulting a patient by video call
  zarlo: unsplash("photo-1770013413878-2530e2c3d82b"), // seller checking an order beside parcels
  suredone: unsplash("photo-1580674285054-bed31e145f59"), // shipping boxes stacked in a delivery van
  prospectingAgent: unsplash("photo-1517245386807-bb43f82c33c4"), // sales conversation over a laptop
  bgsEmail: unsplash("photo-1714079761488-e0c9b9ac4138"), // support agent with headset at a laptop
  prospectDesk: unsplash("photo-1460925895917-afdab827c52f"), // analytics dashboard on a laptop
  autohdr: unsplash("photo-1560448204-e02f11c3d0e2"), // bright real estate living room
  telehealth: unsplash("photo-1576091160550-2173dba999ef"), // clinician on a laptop with stethoscope
  mysmsf: unsplash("photo-1633158829585-23ba8f7c8caf"), // hands stacking coins
  sousChef: unsplash("photo-1716816211590-c15a328a5ff0"), // spread of cooking spices
  teleport: unsplash("photo-1704283860614-803aa8be7993"), // 3D printer mid-print
} as const;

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
