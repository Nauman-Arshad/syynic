import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

/** Inner-page frame: fixed navbar, page content, standard footer. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
