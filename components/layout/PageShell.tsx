import React from "react";
import { getNavData, getSiteSettings } from "@/lib/cms";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

/**
 * Page frame: fixed navbar, page content, standard footer. Loads the menu
 * lists and footer call to action itself, so pages only fetch their own content.
 */
export async function PageShell({ children }: { children: React.ReactNode }) {
  const [{ services, industries }, settings] = await Promise.all([getNavData(), getSiteSettings()]);
  return (
    <>
      <Navbar services={services} industries={industries} />
      <main>{children}</main>
      <Footer services={services} industries={industries} cta={settings.footerCta} />
    </>
  );
}
