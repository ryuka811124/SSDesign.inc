import type { Metadata } from "next";
import { CompanySection } from "@/components/home/CompanySection";
import { Hero } from "@/components/home/Hero";
import { InformationSection } from "@/components/home/InformationSection";
import { ServiceSection } from "@/components/home/ServiceSection";
import { WorksSection } from "@/components/home/WorksSection";
import { ContactBand } from "@/components/layout/ContactBand";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { title: site.title, description: site.description, url: "/" },
};

/** Landing page in the original's order: first view, service, company, information, contact. */
export default function HomePage() {
  return (
    <>
      <div className="on-dark relative isolate -mt-[calc(4rem+1px)] bg-navy text-white lg:-mt-[calc(5rem+1px)]">
        <Hero />
        <ServiceSection />
        <WorksSection />
        <CompanySection />
        <InformationSection />
      </div>
      <ContactBand />
    </>
  );
}
