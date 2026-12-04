import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { MetricsBanner } from "@/components/sections/MetricsBanner";

/*
 * Everything below the fold is code-split. The sections still render on the
 * server (so the HTML is complete for crawlers and first paint), but their
 * client code arrives in separate chunks after the hero is interactive.
 */
const Services = dynamic(() => import("@/components/sections/Services").then((m) => m.Services));
const Steps = dynamic(() => import("@/components/sections/Steps").then((m) => m.Steps));
const WhyUs = dynamic(() => import("@/components/sections/WhyUs").then((m) => m.WhyUs));
// Projects is off the home page (it repeated Selected Work); restore this import
// and the <Projects /> section below to bring it back.
// Pricing is hidden for now. Restore this import and the <Pricing /> section below to bring it back.
// const Pricing = dynamic(() => import("@/components/sections/Pricing").then((m) => m.Pricing));
const CaseStudies = dynamic(() => import("@/components/sections/CaseStudies").then((m) => m.CaseStudies));
// const Projects = dynamic(() => import("@/components/sections/Projects").then((m) => m.Projects));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials").then((m) => m.Testimonials));
const Faq = dynamic(() => import("@/components/sections/Faq").then((m) => m.Faq));

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MetricsBanner />
        {/* Photo-led order: real work straight after the hero, then what we do. */}
        <CaseStudies />
        {/* <Projects limit={3} /> */}
        <Services />
        <Steps />
        <WhyUs />
        {/* <Pricing /> */}
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
