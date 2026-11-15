"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, X, ChevronLeft, ChevronRight, Layers, Sparkles, Play } from "lucide-react";
import GlassFolder, { FolderFile, ArtPreset } from "@/components/ui/glass-folder-cards";
import { works } from "@/data/site";
import SectionTag from "@/components/SectionTag";
import { TextReveal } from "@/components/Animations";

interface WorksSectionProps {
  showTitle?: boolean;
  className?: string;
}

interface ProjectData {
  id: string;
  title: string;
  tags: string;
  img: string;
  categories: string[];
  items: { title: string; img: string }[];
}

export default function WorksSection({
  showTitle = true,
  className = "",
}: WorksSectionProps) {
  // State for full Project Gallery (when clicking "View All Assets")
  const [activeGallery, setActiveGallery] = useState<ProjectData | null>(null);

  // State for single Image Inspection Lightbox
  const [activeLightbox, setActiveLightbox] = useState<{
    projectTitle: string;
    items: { title: string; img: string }[];
    currentIndex: number;
  } | null>(null);

  // Keyboard navigation for lightbox & gallery
  useEffect(() => {
    if (!activeLightbox && !activeGallery) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeLightbox) {
          setActiveLightbox(null);
        } else if (activeGallery) {
          setActiveGallery(null);
        }
      } else if (activeLightbox) {
        if (e.key === "ArrowRight") {
          setActiveLightbox((prev) => {
            if (!prev) return null;
            return {
              ...prev,
              currentIndex: (prev.currentIndex + 1) % prev.items.length,
            };
          });
        } else if (e.key === "ArrowLeft") {
          setActiveLightbox((prev) => {
            if (!prev) return null;
            return {
              ...prev,
              currentIndex: (prev.currentIndex - 1 + prev.items.length) % prev.items.length,
            };
          });
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeLightbox, activeGallery]);

  // Lock body scroll only when modal is active, reliably restore when closed
  useEffect(() => {
    if (activeLightbox || activeGallery) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeLightbox, activeGallery]);

  // Art presets mapped to project index
  const artPresets: ArtPreset[] = ["aurora", "ember", "dusk", "verdant", "glacier"];
  const tones: ("light" | "dark")[] = ["light", "dark", "light", "dark", "dark"];

  // Prepare folder items from site data
  const projectFolders = (works as ProjectData[]).map((proj, idx) => {
    // Generate folder files from project items
    const files: FolderFile[] = proj.items.map((item, itemIdx) => ({
      name: item.title,
      meta: proj.categories[itemIdx % proj.categories.length] || "Design Asset",
      art: artPresets[(idx + itemIdx) % artPresets.length],
      image: item.img,
    }));

    return {
      project: proj,
      label: proj.title,
      meta: `${proj.items.length} Assets · ${proj.categories.join(" & ")}`,
      art: artPresets[idx % artPresets.length],
      tone: tones[idx % tones.length],
      seed: (idx + 1) * 7,
      files,
    };
  });

  const handleOpenSingleAsset = (proj: ProjectData, itemIndex: number) => {
    setActiveLightbox({
      projectTitle: proj.title,
      items: proj.items,
      currentIndex: itemIndex,
    });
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
              Interact with our studio archive. Hover to lean each smoked glass folder, click to fan out the designs, and tap <strong>··· → View All Assets</strong> to browse the complete project collection.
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
        {projectFolders.map((folder, idx) => (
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
              onFileSelect={(file, fileIdx) => {
                const matchIdx = folder.project.items.findIndex((it) => it.title === file.name);
                handleOpenSingleAsset(folder.project, matchIdx !== -1 ? matchIdx : fileIdx % folder.project.items.length);
              }}
              menu={[
                {
                  label: `View All ${folder.project.items.length} Assets`,
                  onSelect: () => {
                    setActiveGallery(folder.project);
                  },
                },
                {
                  label: "Explore Project Gallery",
                  onSelect: () => {
                    setActiveGallery(folder.project);
                  },
                },
              ]}
            />

            {/* Quick Button under folder to open all assets */}
            <button
              onClick={() => setActiveGallery(folder.project)}
              className="mt-6 flex items-center gap-2 text-xs font-semibold text-zinc-500 hover:text-[#0047FF] dark:text-zinc-400 dark:hover:text-blue-400 transition-colors cursor-pointer group"
            >
              <Layers className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
              <span>Browse all {folder.project.items.length} assets →</span>
            </button>
          </div>
        ))}
      </div>

      <div className="mt-14 text-center">
        <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 dark:text-zinc-500 uppercase">
          Hover to lean · Click folder to fan · Click ··· or &quot;Browse all assets&quot; for full project gallery
        </p>
      </div>

      {/* FULL PROJECT ASSETS GALLERY MODAL */}
      {activeGallery && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-2xl p-4 sm:p-8 overflow-y-auto"
          onClick={() => setActiveGallery(null)}
          style={{ animation: "worksFadeIn 0.25s ease-out forwards" }}
        >
          <div
            className="relative w-full max-w-6xl max-h-[90vh] bg-white dark:bg-[#0c0c0e] border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Gallery Modal Header */}
            <div className="flex items-center justify-between px-6 sm:px-10 py-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/70 backdrop-blur-md sticky top-0 z-20">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                    {activeGallery.title}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-semibold bg-[#0047FF]/10 text-[#0047FF] border border-[#0047FF]/20">
                    {activeGallery.items.length} Assets
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                  {activeGallery.tags}
                </p>
              </div>

              <button
                onClick={() => setActiveGallery(null)}
                className="w-10 h-10 rounded-full bg-zinc-200/70 hover:bg-zinc-300 dark:bg-zinc-800/80 dark:hover:bg-zinc-700 text-zinc-800 dark:text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Close Gallery"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Gallery Grid showing ALL project assets */}
            <div className="p-6 sm:p-10 overflow-y-auto max-h-[calc(90vh-100px)]">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeGallery.items.map((item, idx) => (
                  <div
                    key={item.title + idx}
                    onClick={() => handleOpenSingleAsset(activeGallery, idx)}
                    className="group relative rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950 flex items-center justify-center">
                      {/\.(mp4|mov|webm)$/i.test(item.img) ? (
                        <div className="relative w-full h-full">
                          <video
                            src={item.img}
                            muted
                            playsInline
                            autoPlay
                            loop
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 pointer-events-none"
                          />
                          <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[10px] font-mono text-white font-semibold flex items-center gap-1.5 shadow-lg">
                            <Play className="w-2.5 h-2.5 fill-white text-white" /> VIDEO
                          </div>
                        </div>
                      ) : (
                        <img
                          src={item.img}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 z-10">
                        <span className="text-white text-xs font-semibold flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-blue-400" /> Click to expand
                        </span>
                      </div>
                    </div>
                    <div className="p-4 flex items-center justify-between bg-white dark:bg-zinc-900 border-t border-zinc-100 dark:border-zinc-800/80">
                      <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-[#0047FF] transition-colors truncate">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400 shrink-0 ml-2">
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SINGLE ASSET FULL-SCREEN LIGHTBOX INSPECTOR */}
      {activeLightbox && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/95 backdrop-blur-2xl p-4 sm:p-8"
          onClick={() => setActiveLightbox(null)}
          style={{ animation: "worksFadeIn 0.25s ease-out forwards" }}
        >
          {/* Header */}
          <div className="absolute top-6 inset-x-6 sm:inset-x-12 flex items-center justify-between text-white z-50">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 block">
                {activeLightbox.projectTitle} · Asset {activeLightbox.currentIndex + 1} of {activeLightbox.items.length}
              </span>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                {activeLightbox.items[activeLightbox.currentIndex]?.title}
              </h3>
            </div>

            <button
              onClick={() => setActiveLightbox(null)}
              className="p-3 bg-zinc-900/80 hover:bg-zinc-800 text-white rounded-full border border-zinc-700/80 cursor-pointer transition-all hover:scale-105 active:scale-95 flex items-center justify-center"
              aria-label="Close Preview"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Previous Arrow */}
          {activeLightbox.items.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveLightbox((prev) => {
                  if (!prev) return null;
                  return {
                    ...prev,
                    currentIndex: (prev.currentIndex - 1 + prev.items.length) % prev.items.length,
                  };
                });
              }}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-zinc-900/70 hover:bg-zinc-800 text-white border border-zinc-700/60 flex items-center justify-center transition-all hover:scale-110 cursor-pointer"
              aria-label="Previous asset"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Next Arrow */}
          {activeLightbox.items.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveLightbox((prev) => {
                  if (!prev) return null;
                  return {
                    ...prev,
                    currentIndex: (prev.currentIndex + 1) % prev.items.length,
                  };
                });
              }}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-zinc-900/70 hover:bg-zinc-800 text-white border border-zinc-700/60 flex items-center justify-center transition-all hover:scale-110 cursor-pointer"
              aria-label="Next asset"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Image / Video Frame */}
          <div
            className="relative max-w-[92vw] max-h-[80vh] rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 bg-zinc-950 flex items-center justify-center p-2"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: "worksPop 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards" }}
          >
            {/\.(mp4|mov|webm)$/i.test(activeLightbox.items[activeLightbox.currentIndex]?.img || "") ? (
              <video
                key={activeLightbox.items[activeLightbox.currentIndex]?.img}
                src={activeLightbox.items[activeLightbox.currentIndex]?.img}
                controls
                playsInline
                autoPlay
                className="max-w-full max-h-[76vh] object-contain rounded-xl shadow-2xl"
              />
            ) : (
              <img
                key={activeLightbox.items[activeLightbox.currentIndex]?.img}
                src={activeLightbox.items[activeLightbox.currentIndex]?.img}
                alt={activeLightbox.items[activeLightbox.currentIndex]?.title}
                className="max-w-full max-h-[76vh] object-contain rounded-xl"
              />
            )}
          </div>

          {/* Bottom Controls / Keyboard Hint */}
          <div className="absolute bottom-6 inset-x-0 flex items-center justify-center gap-4 text-xs font-mono text-zinc-400">
            <span>Use ← → Arrow keys to navigate</span>
            <span>·</span>
            <span>ESC to close</span>
          </div>
        </div>
      )}
    </section>
  );
}
