"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WorksSection from "@/components/WorksSection";

export default function WorksClient() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#070708] pt-24 pb-16">
      <Navbar />
      <WorksSection />
      <Footer />
    </main>
  );
}
