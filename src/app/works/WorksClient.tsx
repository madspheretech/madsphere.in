"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WorksSection from "@/components/WorksSection";

export default function WorksClient() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#070708] pt-28 pb-16">
      <Navbar />
      <div className="max-w-[1700px] mx-auto px-4 sm:px-8 pt-4">
        <WorksSection />
      </div>
      <Footer />
    </main>
  );
}
