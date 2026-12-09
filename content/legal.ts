import { email, site } from "@/lib/site";
import type { LegalDoc } from "@/lib/cms/types";

/*
 * Default copy. The site shows this until Sanity is connected (see README),
 * and scripts/sanity-seed.ts turns it into the first import for Sanity.
 * Once Sanity is live, edit this content in the Studio instead.
 *
 * Placeholder legal copy so the footer links resolve to real pages. Have a
 * lawyer review and replace this before launch; the structure is standard, the
 * wording is not tailored to your jurisdiction or business.
 */

const legalUpdated = "September 9, 2026";

export const terms: LegalDoc = {
  title: "Terms of Service",
  updated: legalUpdated,
  intro: `These terms govern your use of the ${site.name} website. By using the site you agree to them. Engagements for services are governed by a separate written agreement.`,
  sections: [
    {
      heading: "Use of the site",
      body: [
        "You may browse the site and use its content for evaluating our services. You may not copy, scrape, or republish the content, interfere with the site's operation, or use it for any unlawful purpose.",
      ],
    },
    {
      heading: "Content and accuracy",
      body: [
        "We work to keep the information on this site accurate, but it is provided for general information only and may change without notice. Figures, timelines, and pricing shown on the site are indicative and are confirmed in a written proposal before any engagement begins.",
      ],
    },
    {
      heading: "Intellectual property",
      body: [
        `The site, its design, text, graphics, and logos belong to ${site.name} or its licensors and are protected by copyright and trademark law. Client names and marks shown on the site belong to their respective owners.`,
      ],
    },
    {
      heading: "Third-party links",
      body: [
        "The site may link to third-party websites and tools, including booking and email services. We are not responsible for their content or privacy practices.",
      ],
    },
    {
      heading: "Disclaimer and limitation of liability",
      body: [
        "The site is provided as is, without warranties of any kind. To the fullest extent permitted by law, we are not liable for any loss or damage arising from your use of the site or reliance on its content.",
      ],
    },
    {
      heading: "Changes",
      body: [
        "We may update these terms from time to time. The date at the top of this page shows when they last changed. Continued use of the site after a change means you accept the new terms.",
      ],
    },
    {
      heading: "Contact",
      body: [`Questions about these terms can be sent to ${email}.`],
    },
  ],
};

export const privacy: LegalDoc = {
  title: "Privacy Policy",
  updated: legalUpdated,
  intro: `This policy explains what personal data ${site.name} collects through this website, why, and what your rights are.`,
  sections: [
    {
      heading: "What we collect",
      body: [
        "When you contact us by email or book a call, we receive the details you send: your name, email address, company, and anything you write in your message. Bookings are handled by Calendly, which processes the details you enter under its own privacy policy.",
        "When you visit the site, our hosting provider records standard server logs such as IP address, browser type, pages visited, and timestamps, used only to keep the site secure and available.",
      ],
    },
    {
      heading: "How we use it",
      body: [
        "We use your contact details to respond to your enquiry, schedule and run discovery calls, and send proposals you have asked for. We do not sell personal data and we do not use it for advertising.",
      ],
    },
    {
      heading: "Cookies and analytics",
      body: [
        "This site does not set tracking cookies. If we add analytics in the future, this policy will be updated and any non-essential cookies will require your consent where the law demands it.",
      ],
    },
    {
      heading: "Sharing and processors",
      body: [
        "Your data is processed by the providers we rely on to run the site and our business, such as email, calendar, and hosting services, under agreements that restrict them to acting on our instructions.",
      ],
    },
    {
      heading: "Retention",
      body: [
        "We keep enquiry correspondence for as long as needed to respond and, if an engagement follows, for the life of the relationship plus the period required by law. Server logs are kept for a short, fixed period.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        `Depending on where you live, you may have the right to access, correct, delete, or restrict the use of your personal data, and to object to processing. To exercise any of these rights, email ${email}. You may also complain to your local data protection authority.`,
      ],
    },
    {
      heading: "Changes",
      body: [
        "We may update this policy. The date at the top of this page shows when it last changed.",
      ],
    },
  ],
};
