import type { ReactNode } from "react";
import { Navbar } from "@/components/site/layout/Navbar";
import { Footer } from "@/components/site/layout/Footer";
import { BackToTop } from "@/components/site/layout/BackToTop";
import { getSiteSettings } from "@/lib/services/site/settings";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const siteSettings = await getSiteSettings();

  return (
    <div className="site-font">
      <Navbar />
      {children}
      <Footer data={siteSettings} />
      <BackToTop />
    </div>
  );
}
