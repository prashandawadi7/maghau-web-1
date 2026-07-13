import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/seo/JsonLd";
import { Categories } from "@/components/sections/Categories";
import { DownloadApp } from "@/components/sections/DownloadApp";
import { FAQ } from "@/components/sections/FAQ";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { InvestorSection } from "@/components/sections/InvestorSection";
import { Press } from "@/components/sections/Press";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { localBusinessSchema } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Stats />
        <Features />
        <Categories />
        <HowItWorks />
        <Testimonials />
        <Press />
        <DownloadApp />
        <FAQ />
        <InvestorSection />
      </main>
      <Footer />
    </>
  );
}
