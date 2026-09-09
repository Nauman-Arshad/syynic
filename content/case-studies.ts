import { images } from "@/lib/images";

/*
 * Placeholder case studies. Titles, figures, and client descriptions are
 * illustrative; replace with real, approved engagements before launch.
 */
export const caseStudies = [
  {
    slug: "ai-support-ecommerce",
    title: "Automated customer support for an e-commerce leader",
    outcome: "An AI support agent resolves most tickets without a human, cutting first response from hours to seconds.",
    result: "78% of tickets resolved by AI",
    client: "Multi-brand online retailer",
    industry: "eCommerce",
    services: ["ai-automations"],
    timeline: "6 weeks",
    image: images.audio[0],
    challenge:
      "A support team of nine was handling 20,000 tickets a month, most of them order status, returns, and sizing questions. First response averaged eleven hours and the backlog spiked after every campaign.",
    approach: [
      "Mapped the ticket mix and found that four intents covered most of the volume.",
      "Built an AI agent connected to the order system, returns portal, and helpdesk, with answers grounded in live order data.",
      "Added confidence thresholds and a one-click handoff so anything unusual reached a person with full context.",
      "Rolled out by intent over three weeks, measuring resolution and customer satisfaction at each step.",
    ],
    results: [
      { value: "78%", label: "Tickets resolved without a human" },
      { value: "< 30s", label: "First response, from 11 hours" },
      { value: "+12 pts", label: "CSAT on automated conversations" },
    ],
    quote: "Our AI agent now closes most support tickets before a human sees them, and the team finally has time for the hard ones.",
  },
  {
    slug: "logistics-saas-mvp",
    title: "Spreadsheet to SaaS in 8 weeks for a logistics startup",
    outcome: "A manual dispatch process became a multi-tenant platform with paying customers from month one.",
    result: "12,000+ shipments a month",
    client: "Regional freight and dispatch startup",
    industry: "Logistics & Field Operations",
    services: ["saas-development"],
    timeline: "8 weeks to launch",
    image: images.audio[1],
    challenge:
      "Dispatch ran on shared spreadsheets and phone calls. The founders had signed three carriers who wanted a real product, and every week on spreadsheets risked losing them.",
    approach: [
      "Two-week discovery to model shipments, carriers, and pricing, and to cut the scope to what the first customers would pay for.",
      "Multi-tenant platform with roles, dispatch board, driver app, and invoicing, built in weekly increments the founders demoed to carriers.",
      "Cloud infrastructure, CI/CD, and monitoring in place before the first customer went live.",
      "Ongoing sprints after launch, adding route optimisation and customer tracking pages as usage grew.",
    ],
    results: [
      { value: "8 wks", label: "From kickoff to first paying customer" },
      { value: "12,000+", label: "Shipments handled per month" },
      { value: "0", label: "Rebuilds through 20x growth" },
    ],
    quote: "Six weeks from whiteboard to paying customers. They designed for scale before we asked.",
  },
  {
    slug: "b2b-website-rebuild",
    title: "Website rebuild that tripled qualified leads for a B2B consultancy",
    outcome: "A conversion-first redesign with sub-second load times, plus technical SEO that lifted organic traffic.",
    result: "3.1x demo bookings in 90 days",
    client: "B2B operations consultancy",
    industry: "B2B Services",
    services: ["web-development"],
    timeline: "5 weeks",
    image: images.audio[2],
    challenge:
      "The old site took six seconds to load, buried the offer under service pages, and converted less than one percent of visitors. Paid traffic was being wasted on it.",
    approach: [
      "Repositioned the site around one outcome and one call to action, with proof placed where doubts arise.",
      "Rebuilt on Next.js with a performance budget enforced in CI, cutting load time to under a second on mobile.",
      "Migrated every URL with redirects, added structured data, and fixed crawl issues that had hidden half the site from search.",
      "Launched with analytics and a testing plan, then iterated monthly on the pages that mattered.",
    ],
    results: [
      { value: "3.1x", label: "Demo bookings in 90 days" },
      { value: "0.8s", label: "Mobile load time, from 6s" },
      { value: "+64%", label: "Organic traffic in six months" },
    ],
    quote: "Our site loads in under a second and demo bookings tripled.",
  },
  {
    slug: "dental-voice-agent",
    title: "After-hours voice agent for a multi-location dental group",
    outcome: "A voice agent books appointments and answers insurance questions across every clinic, all night.",
    result: "14 clinics, zero missed calls",
    client: "Dental group with 14 locations",
    industry: "Healthcare",
    services: ["ai-automations"],
    timeline: "4 weeks",
    image: images.audio[3],
    challenge:
      "Calls after 5pm went to voicemail, and most callers never left one. Each clinic used a different scheduling setup, so a single answering service could not book for all of them.",
    approach: [
      "Voice agent trained on each clinic's services, hours, and insurance rules, with a shared persona across locations.",
      "Integrated with the practice management system to check availability and book in real time.",
      "Escalation path for emergencies and anything the agent was not confident about, with transcripts sent to the front desk.",
      "Piloted in two clinics, tuned on real calls, then rolled out to all fourteen.",
    ],
    results: [
      { value: "0", label: "Missed after-hours calls" },
      { value: "+31%", label: "New-patient bookings" },
      { value: "14", label: "Clinics on one agent" },
    ],
    quote: "The voice agent books more appointments than our front desk ever did.",
  },
] as const;

export type CaseStudy = (typeof caseStudies)[number];

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);
