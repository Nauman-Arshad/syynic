import { faces } from "@/lib/images";

type Chip = { text: string; face: string; tone: "white" | "lime" | "teal" };

/* Short client soundbites. Replace with verified quotes before launch. */
export const marqueeRows: Chip[][] = [
  [
    { text: "Our AI agent now closes 78% of support tickets before a human sees them.", face: faces.k, tone: "white" },
    { text: "They designed for scale before we asked. Twenty times the users, zero rebuilds.", face: faces.f, tone: "lime" },
    { text: "Lead intake went from a backlog of forms to qualified calls every morning.", face: faces.g, tone: "white" },
    { text: "Six weeks from whiteboard to paying customers.", face: faces.l, tone: "white" },
  ],
  [
    { text: "The voice agent books more appointments than our front desk ever did.", face: faces.h, tone: "white" },
    { text: "Weekly demos meant we never wondered where the project was.", face: faces.d, tone: "white" },
    { text: "Our site loads in under a second and demo bookings tripled.", face: faces.i, tone: "lime" },
    { text: "It paid for itself in the first quarter.", face: faces.e, tone: "white" },
  ],
  [
    { text: "Finally a dev team that speaks both product and revenue.", face: faces.j, tone: "teal" },
    { text: "They integrated AI into our existing stack without replacing a single tool.", face: faces.c, tone: "white" },
    { text: "Every automated action is logged. Our compliance team loves it.", face: faces.b, tone: "white" },
    { text: "We stopped hiring for data entry and started hiring for growth.", face: faces.a, tone: "white" },
  ],
];
