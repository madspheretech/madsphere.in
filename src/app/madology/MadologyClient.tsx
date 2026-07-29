"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Check } from "lucide-react";

export default function MadologyClient() {
  const [downloaded, setDownloaded] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const triggerDownload = (e?: React.MouseEvent<HTMLButtonElement>) => {
    // Spawn subtle shockwave ripple at click coordinates
    if (e) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setRipples((prev) => [...prev, { id: Date.now(), x, y }]);
    }

    const link = document.createElement("a");
    link.href = "/mascot.png";
    link.download = "madsphere-mascot.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2200);
  };

  // Keyboard shortcut listener: Press 'D' or 'Enter' or 'Space' to download
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "d" || e.key === "D" || e.key === "Enter") {
        triggerDownload();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="fixed inset-0 z-10 bg-white flex flex-col items-center justify-center p-6 select-none overflow-hidden">
      {/* Subtle ambient light gradient background */}
      <div className="absolute inset-0 bg-radial from-blue-50/40 via-white to-white pointer-events-none -z-10" />

      {/* Main Centered Download Button Container */}
      <div className="relative flex flex-col items-center gap-6">
        <motion.button
          onClick={triggerDownload}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className={`relative overflow-hidden px-12 py-5 rounded-full font-extrabold text-base md:text-lg tracking-widest uppercase transition-all duration-300 shadow-2xl cursor-pointer flex items-center gap-3 ${
            downloaded
              ? "bg-emerald-600 text-white shadow-emerald-500/30"
              : "bg-[#0047FF] hover:bg-blue-700 text-white shadow-blue-600/30 hover:shadow-blue-600/40"
          }`}
        >
          {/* Click Shockwave Ripples */}
          {ripples.map((r) => (
            <motion.span
              key={r.id}
              initial={{ scale: 0, opacity: 0.6 }}
              animate={{ scale: 4, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              onAnimationComplete={() =>
                setRipples((prev) => prev.filter((item) => item.id !== r.id))
              }
              className="absolute rounded-full bg-white/40 pointer-events-none -translate-x-1/2 -translate-y-1/2 w-20 h-20"
              style={{ left: r.x, top: r.y }}
            />
          ))}

          <AnimatePresence mode="wait">
            {downloaded ? (
              <motion.div
                key="done"
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Check className="w-5 h-5 stroke-[3]" />
                <span>Downloaded!</span>
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Download className="w-5 h-5 stroke-[2.5]" />
                <span>Download</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Minimal keyboard shortcut hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400 flex items-center gap-1.5"
        >
          <span>Press</span>
          <kbd className="px-2 py-0.5 rounded bg-zinc-100 border border-zinc-200 text-zinc-600 font-mono text-[10px] font-bold">
            D
          </kbd>
          <span>or click to download</span>
        </motion.div>
      </div>

      {/* Subtle corner watermark */}
      <div className="absolute bottom-8 text-[10px] font-mono tracking-widest text-zinc-300 uppercase">
        MADOLOGY // MADSPHERE
      </div>
    </main>
  );
}
