import { faces } from "@/lib/images";

/* Quote templates — replace names, companies, and photos with real, approved client quotes. */
export const testimonials = [
  {
    quote: "They automated our entire lead intake in under a month. Our sales team now starts every morning with qualified conversations instead of a backlog of forms. It paid for itself in the first quarter.",
    name: "[Client Name]",
    role: "Founder & CEO, [Company]",
    face: faces.e,
  },
  {
    quote: "I have worked with a lot of dev shops. This is the first team that designed for scale before we asked. Eighteen months and a 20x user increase later, we have not had to rebuild a single core service.",
    name: "[Client Name]",
    role: "CTO, [Company]",
    face: faces.f,
  },
  {
    quote: "The voice agent handles our after-hours calls better than our old answering service did during the day. Bookings are up and nobody misses a call anymore.",
    name: "[Client Name]",
    role: "Operations Director, [Company]",
    face: faces.g,
  },
  {
    quote: "We went from a Figma file to a live, fast, SEO-ready site in five weeks. Demo requests tripled and the site has not dropped below a 95 performance score since.",
    name: "[Client Name]",
    role: "Head of Marketing, [Company]",
    face: faces.h,
  },
  {
    quote: "They plugged AI into our existing CRM and helpdesk without replacing anything. The team kept the tools they knew and stopped doing the repetitive parts.",
    name: "[Client Name]",
    role: "COO, [Company]",
    face: faces.i,
  },
  {
    quote: "Weekly builds, clear budgets, and no surprises. Our MVP reached paying users in eight weeks and the architecture has carried us through every growth spurt since.",
    name: "[Client Name]",
    role: "Co-founder, [Company]",
    face: faces.j,
  },
] as const;
