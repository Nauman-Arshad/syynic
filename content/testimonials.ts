import type { Testimonial } from "@/lib/cms/types";

/*
 * Default copy. The site shows this until Sanity is connected (see README),
 * and scripts/sanity-seed.ts turns it into the first import for Sanity.
 * Once Sanity is live, edit this content in the Studio instead.
 *
 * Client reviews, quoted word for word from five-star Upwork feedback (some are
 * excerpts of a longer review). `client` is the client name on the Upwork
 * contract; `project` is what the engagement covered. The home page shows the
 * first six; /reviews shows them all.
 */
export const testimonials: readonly Testimonial[] = [
  {
    quote:
      "Nauman has been an excellent partner in building out our full assessment suite from the ground up. He took our requirements for a complex, multi-part leadership assessment system and turned them into a working, reliable platform in Replit. His technical skill covers both the front end and back end, and he consistently delivered clean, functional work on schedule.",
    client: "Culture Shift Advisors",
    project: "Leadership assessment platform",
    rating: 5,
  },
  {
    quote:
      "Nauman was excellent to work with and I'd hire him again without hesitation. He took full ownership of the project rather than just executing tickets — fixing existing bugs and building new functionality on his own initiative. Reliable, capable, and easy to work with throughout. Highly recommended.",
    client: "iRevise",
    project: "EdTech SaaS platform",
    rating: 5,
  },
  {
    quote:
      "Nauman was amazing to work with. I have been working on my project with him since the beginning and he was able to provide feedback, give suggestions, and give updates on the project consistently. He has been an integral part of building my project and I would highly recommend hiring him!",
    client: "CARDEX",
    project: "Trading card app MVP",
    rating: 5,
  },
  {
    quote:
      "His technical skills are top-notch, and he approached each task with dedication and a proactive mindset, often going beyond the initial requirements to ensure our platform was running smoothly and efficiently.",
    client: "Julien Dhobb",
    project: "Ruby on Rails API integration",
    rating: 5,
  },
  {
    quote:
      "He is very honest, transparent, and communicative of where he is in the project. Highly recommend him and will definitely hire him in the future.",
    client: "INFERA Advisory",
    project: "AI and automation systems",
    rating: 5,
  },
  {
    quote:
      "I'm very satisfied with the job – it was done perfectly and exactly as requested. Great communication and overall a smooth experience.",
    client: "Skyscape AB",
    project: "n8n email, PDF, and Excel automation",
    rating: 5,
  },
  {
    quote:
      "We are continuing to work with Nauman on a new contract because of the quality of his work. I recommend him without hesitation to anyone looking for a dependable developer.",
    client: "Culture Shift Advisors",
    project: "Platform maintenance and development",
    rating: 5,
  },
  {
    quote:
      "In terms of the actual development work, the developer exceeded my expectations. They demonstrated a strong understanding of the requirements and delivered a product that was both functional and aesthetically pleasing.",
    client: "P K",
    project: "NFT authentication tool",
    rating: 5,
  },
  {
    quote: "He is a great developer, even though it appears he just started here in upwork. He is very good at what he does.",
    client: "James Oneyibo",
    project: "Ruby on Rails project",
    rating: 5,
  },
];
