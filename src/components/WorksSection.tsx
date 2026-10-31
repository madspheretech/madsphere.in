"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, X, ExternalLink, Eye } from "lucide-react";
import GlassFolder, { FolderFile, ArtPreset } from "@/components/ui/glass-folder-cards";
import { works, worksHero } from "@/data/site";
import SectionTag from "@/components/SectionTag";
import { TextReveal } from "@/components/Animations";

interface WorksSectionProps {
  showTitle?: boolean;
  className?: string;
}

export default function WorksSection({
  showTitle = true,
  className = "",
}: WorksSectionProps) {
  const [activePreview, setActivePreview] = useState<{
    title: string;
    img: string;
    category?: string;
  } | null>(null);

  // Map MadSphere projects into glass folder configurations
  const folderConfigs: {
    label: string;
    meta?: string;
    art: ArtPreset;
    tone?: "light" | "dark";
    seed: number;
    files: FolderFile[];
  }[] = [
    {
      label: "Theatre Treats",
      meta: "12 Assets · Branding & Web",
      art: "aurora",
      tone: "light",
      seed: 5,
      files: [
        { name: "Brand Identity", meta: "Logo & Styleguide", art: "aurora", image: "/works/theatre-treats/logo.jpeg" },
        { name: "Packaging 01", meta: "Artisan Box Design", art: "ember", image: "/works/theatre-treats/product-design-1.jpeg" },
        { name: "Packaging 02", meta: "Snack Pouch System", art: "dusk", image: "/works/theatre-treats/product-design-2.jpeg" },
        { name: "Web Interface", meta: "Next.js Experience", art: "glacier", image: "/works/theatre-treats/website-page-1.jpeg" },
      ],
    },
    {
      label: "Shipnexa",
      meta: "11 Assets · Logistics Identity",
      art: "ember",
      tone: "dark",
      seed: 9,
      files: [
        { name: "Core Mark", meta: "Vector Geometry", art: "ember", image: "/works/shipnexa/logo.jpeg" },
        { name: "Stationery", meta: "Double-sided Cards", art: "aurora", image: "/works/shipnexa/visiting-card-front.jpeg" },
        { name: "Brand Book 01", meta: "Color & Typography", art: "dusk", image: "/works/shipnexa/guidelines-1.jpeg" },
        { name: "Grid System", meta: "Design Architecture", art: "glacier", image: "/works/shipnexa/guidelines-4.jpeg" },
      ],
    },
    {
      label: "Cross Road",
      meta: "Menu & Hospitality Brand",
      art: "dusk",
      tone: "light",
      seed: 14,
      files: [
        { name: "Restaurant Mark", meta: "Bespoke Logotype", art: "dusk", image: "/works/cross-road/logo.jpeg" },
        { name: "Cocktail Menu", meta: "Editorial Layout", art: "ember", image: "/works/cross-road/menu-design-1.jpeg" },
        { name: "Dinner Menu", meta: "Print Finish & Paper", art: "verdant", image: "/works/cross-road/menu-design-2.jpeg" },
      ],
    },
    {
      label: "Ferro Infracon",
      meta: "Industrial Digital Identity",
      art: "verdant",
      tone: "dark",
      seed: 21,
      files: [
        { name: "Brand Launch", meta: "Key Visual 01", art: "verdant", image: "/works/ferro-infracon/post-1.jpeg" },
        { name: "Corporate Comms", meta: "Key Visual 02", art: "aurora", image: "/works/ferro-infracon/post-2.jpeg" },
      ],
    },
    {
      label: "Digital Archives",
      meta: "12 Projects · 2024–2026",
      art: "glacier",
      tone: "dark",
      seed: 33,
      files: [
        { name: "E-Commerce App", meta: "High-speed UI", art: "glacier", image: "/works/other-projects/website-1.jpeg" },
        { name: "FinTech Portal", meta: "Dashboard System", art: "aurora", image: "/works/other-projects/website-2.jpeg" },
        { name: "Motion Posters", meta: "Social Campaign", art: "ember", image: "/works/other-projects/sm-1.jpeg" },
        { name: "Packaging Kit", meta: "Luxury Retail", art: "dusk", image: "/works/other-projects/pd-1.jpeg" },
      ],
    },
  ];

  const handleSelectFile = (file: FolderFile, folderLabel: string) => {
    if (file.image) {
      setActivePreview({
        title: `${folderLabel} — ${file.name}`,
        img: file.image,
        category: file.meta,
      });
    }
  };

  return (
    <section id="works" className={`relative z-10 py-24 px-4 sm:px-8 max-w-[1700px] mx-auto ${className}`}>
      {/* Background radial grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08] dark:opacity-[0.14]"
        style={{
          backgroundImage: "radial-gradient(#0047FF 1.2px, transparent 1.4px)",
          backgroundSize: "28px 28px",
        }}
      />

      {showTitle && (
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="flex flex-col gap-4">
            <SectionTag label="Selected Works · 2024–2026" />
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50 leading-[1.08]">
              <TextReveal>Tactile Objects. Real Artifacts.</TextReveal>
            </h2>
            <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 max-w-xl leading-relaxed font-sans">
              Interact with our studio archive. Hover to lean each smoked glass folder, click to fan out the designs, and tap any artifact for high-res inspection.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="h-12 flex items-center bg-[#0047FF] hover:bg-blue-700 text-white rounded-full pl-6 pr-2 text-xs font-bold uppercase tracking-widest transition-colors shadow-lg shadow-blue-500/20 cursor-pointer shrink-0"
            >
              Start a Project
              <span className="ml-3 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </span>
            </Link>
          </div>
        </div>
      )}

      {/* Glass Folder Cards Grid */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-16 items-end justify-items-center py-6">
        {folderConfigs.map((folder, idx) => (
          <div key={folder.label} className="relative flex flex-col items-center">
            <GlassFolder
              label={folder.label}
              meta={folder.meta}
              art={folder.art}
              seed={folder.seed}
              tone={folder.tone}
              action="more"
              labelPlacement={idx % 2 === 0 ? "bottom-left" : "top-left"}
              appearDelay={idx * 80}
              files={folder.files}
              onFileSelect={(file) => handleSelectFile(file, folder.label)}
              menu={[
                {
                  label: "View All Assets",
                  onSelect: () => {
                    const firstImg = folder.files.find((f) => f.image);
                    if (firstImg) handleSelectFile(firstImg, folder.label);
                  },
                },
                {
                  label: "Project Details",
                  onSelect: () => {
                    const firstImg = folder.files.find((f) => f.image);
                    if (firstImg) handleSelectFile(firstImg, folder.label);
                  },
                },
              ]}
            />
          </div>
        ))}
      </div>

      <div className="mt-14 text-center">
        <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 dark:text-zinc-500 uppercase">
          Hover to lean · Click folder to open & fan · Tap any sheet to preview
        </p>
      </div>

      {/* High-Resolution Inspection Lightbox Modal */}
      {activePreview && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-2xl p-4 sm:p-8"
          onClick={() => setActivePreview(null)}
          style={{ animation: "worksFadeIn 0.25s ease-out forwards" }}
        >
          <style>{`
            @keyframes worksFadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes worksPop {
              from { transform: scale(0.95); opacity: 0; }
              to { transform: scale(1); opacity: 1; }
            }
          `}</style>

          <div className="absolute top-6 inset-x-6 sm:inset-x-12 flex items-center justify-between text-white z-50">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 block">
                {activePreview.category || "Design Artifact"}
              </span>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                {activePreview.title}
              </h3>
            </div>

            <button
              onClick={() => setActivePreview(null)}
              className="p-3 bg-zinc-900/80 hover:bg-zinc-800 text-white rounded-full border border-zinc-700/80 cursor-pointer transition-all hover:scale-105 active:scale-95 flex items-center justify-center"
              aria-label="Close Preview"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          <div
            className="relative max-w-[92vw] max-h-[82vh] rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 bg-zinc-950 flex items-center justify-center p-2"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: "worksPop 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards" }}
          >
            <img
              src={activePreview.img}
              alt={activePreview.title}
              className="max-w-full max-h-[78vh] object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
