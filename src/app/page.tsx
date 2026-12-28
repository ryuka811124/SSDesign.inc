import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ServiceIndex } from "@/components/home/ServiceIndex";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { title: site.title, description: site.description, url: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceIndex />
    </>
  );
}
