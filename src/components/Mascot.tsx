"use client";

import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type MascotPose =
  | "hero"
  | "explore"
  | "like"
  | "social"
  | "inquiry"
  | "email"
  | "call"
  | "success";

interface PoseMeta {
  w: number;
  h: number;
  cx: number;
  below: number;
}

const POSES: Record<`rio-${MascotPose}` | `nia-${MascotPose}`, PoseMeta> = {
  "rio-hero": { w: 599, h: 589, cx: 0.492, below: 56 },
  "nia-hero": { w: 557, h: 538, cx: 0.501, below: 41 },
  "rio-explore": { w: 582, h: 574, cx: 0.529, below: 16 },
  "nia-explore": { w: 530, h: 547, cx: 0.479, below: 15 },
  "rio-social": { w: 614, h: 597, cx: 0.521, below: 24 },
  "nia-social": { w: 569, h: 578, cx: 0.51, below: 23 },
  "rio-call": { w: 617, h: 562, cx: 0.533, below: 11 },
  "nia-call": { w: 589, h: 583, cx: 0.514, below: 63 },
  "rio-like": { w: 619, h: 601, cx: 0.53, below: 21 },
  "nia-like": { w: 577, h: 581, cx: 0.501, below: 20 },
  "rio-email": { w: 586, h: 594, cx: 0.486, below: 23 },
  "nia-email": { w: 550, h: 572, cx: 0.48, below: 25 },
  "rio-inquiry": { w: 610, h: 588, cx: 0.498, below: 75 },
  "nia-inquiry": { w: 592, h: 564, cx: 0.505, below: 67 },
  "rio-success": { w: 599, h: 585, cx: 0.508, below: 13 },
  "nia-success": { w: 585, h: 562, cx: 0.508, below: 18 },
};

const SCROLL_STAGES: { max: number; pose: MascotPose; line: string }[] = [
  { max: 0.14, pose: "hero", line: "Hey! Scroll with us" },
  { max: 0.30, pose: "explore", line: "See what we craft!" },
  { max: 0.46, pose: "like", line: "Built to stand out" },
  { max: 0.62, pose: "social", line: "Let's go viral!" },
  { max: 0.78, pose: "inquiry", line: "Like our work?" },
  { max: 0.90, pose: "email", line: "We're all ears!" },
  { max: 1.01, pose: "call", line: "Let's get mad together!" },
];

const ALL_POSES: MascotPose[] = [
  "hero",
  "explore",
  "like",
  "social",
  "inquiry",
  "email",
  "call",
  "success",
];

const STAGE_BASE = 1240;
const RIO_X = 0.33;
const NIA_X = 0.675;

function getStageForProgress(progress: number) {
  for (const stage of SCROLL_STAGES) {
    if (progress <= stage.max) return stage;
  }
  return SCROLL_STAGES[SCROLL_STAGES.length - 1];
}

export default function Mascot() {
  const pathname = usePathname();
  const router = useRouter();
  const reducedMotion = useReducedMotion();

  const [isHovered, setIsHovered] = useState(false);
  const [scrollPose, setScrollPose] = useState<MascotPose>("hero");
  const [scrollLine, setScrollLine] = useState<string>("Hey! Scroll with us");
  const [showScrollBubble, setShowScrollBubble] = useState(false);

  const isHiddenRoute =
    pathname === "/works" ||
    pathname === "/careers" ||
    pathname === "/contact" ||
    pathname === "/connect" ||
    pathname === "/company-profile" ||
    pathname.startsWith("/madology") ||
    pathname.startsWith("/admin");

  const { scrollY, scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 160, damping: 24 });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  // Scroll-driven physical movement: horizontal sway, walking cadence bob, and velocity lean
  const driftX = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0, -26, -8, -32, 0]
  );
  const walkBobY = useTransform(scrollY, (y) => {
    if (y < 12) return 0;
    return -Math.abs(Math.sin(y * 0.028)) * 10;
  });
  const smoothBobY = useSpring(walkBobY, { stiffness: 260, damping: 20 });
  const velocityTilt = useTransform(smoothVelocity, [-2000, 0, 2000], [-6, 0, 6]);

  // Preload compact reaction frames for instant zero-flicker transitions while scrolling
  useEffect(() => {
    if (isHiddenRoute) return;
    const timer = window.setTimeout(() => {
      ALL_POSES.forEach((pose) => {
        (["rio", "nia"] as const).forEach((who) => {
          const img = new Image();
          img.decoding = "async";
          img.src = `/connect/reactions/${who}-${pose}-sm.webp`;
        });
      });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [isHiddenRoute]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const stage = getStageForProgress(latest);
    if (stage.pose !== scrollPose) {
      setScrollPose(stage.pose);
      setScrollLine(stage.line);
      if (latest > 0.04) {
        setShowScrollBubble(true);
      }
    }
  });

  // Auto-hide transient scroll bubble after settling
  useEffect(() => {
    if (!showScrollBubble || isHovered) return;
    const t = window.setTimeout(() => setShowScrollBubble(false), 2200);
    return () => window.clearTimeout(t);
  }, [showScrollBubble, scrollPose, isHovered]);

  if (isHiddenRoute) {
    return null;
  }

  const activePose: MascotPose = isHovered ? "inquiry" : scrollPose;
  const bubbleVisible = isHovered || showScrollBubble;

  const renderCharacter = (who: "rio" | "nia") => {
    const dims = POSES[`${who}-${activePose}`];
    const widthPct = (dims.w / STAGE_BASE) * 100;
    const originX = who === "rio" ? RIO_X : NIA_X;
    const leftPct = (originX - dims.cx * (dims.w / STAGE_BASE)) * 100;
    const bottomPct = (-dims.below / STAGE_BASE) * 100;

    return (
      <motion.div
        key={who}
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: who === "rio" ? 3 : 2,
          transformOrigin: `${originX * 100}% 100%`,
        }}
        animate={
          reducedMotion
            ? undefined
            : {
                scale: [1, 1.012, 1],
                y: who === "rio" ? [0, -2, 0] : [0, -1.5, 0],
              }
        }
        transition={{
          duration: who === "rio" ? 3.8 : 4.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={`${who}-${activePose}`}
            src={`/connect/reactions/${who}-${activePose}-sm.webp`}
            alt={who === "rio" ? "Rio" : "Nia"}
            width={dims.w}
            height={dims.h}
            draggable={false}
            className="absolute max-w-none select-none drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)]"
            style={{
              width: `${widthPct.toFixed(2)}%`,
              height: "auto",
              left: `${leftPct.toFixed(2)}%`,
              bottom: `${bottomPct.toFixed(2)}%`,
            }}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.14 } }}
            transition={{
              opacity: { duration: 0.16 },
              y: { type: "spring", stiffness: 500, damping: 26 },
            }}
          />
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6, type: "spring", stiffness: 140, damping: 18 }}
      className="fixed bottom-0 right-2 sm:right-5 md:right-10 z-[60] pointer-events-auto cursor-pointer select-none pb-[env(safe-area-inset-bottom)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => router.push("/contact")}
      role="button"
      tabIndex={0}
      aria-label="Rio & Nia from MadSphere — Contact us"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          router.push("/contact");
        }
      }}
    >
      <motion.div
        style={
          reducedMotion
            ? undefined
            : {
                x: driftX,
                y: smoothBobY,
                rotate: velocityTilt,
              }
        }
        className="relative"
      >
        <AnimatePresence mode="wait">
          {bubbleVisible && (
            <motion.div
              key={isHovered ? "hover" : scrollLine}
              initial={{ opacity: 0, scale: 0.85, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 6 }}
              transition={{ type: "spring", stiffness: 460, damping: 26 }}
              className="absolute bottom-full right-1 sm:right-2 mb-1.5 sm:mb-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-2xl border-2 border-[#101334] bg-[#FFFAED] text-[#101334] shadow-[3px_4px_0_rgba(16,19,52,0.18)] whitespace-nowrap pointer-events-none"
            >
              <div className="text-[11px] sm:text-xs font-extrabold tracking-tight leading-tight">
                {isHovered ? "Let's get mad together!" : scrollLine}
              </div>
              {isHovered && (
                <div className="text-[9px] sm:text-[10px] font-bold text-[#2430C4] mt-0.5 leading-none">
                  Click to start a project →
                </div>
              )}
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 right-4 sm:right-6 w-2.5 h-2.5 bg-[#FFFAED] border-r-2 border-b-2 border-[#101334] rotate-45"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Rio & Nia stage */}
        <motion.div
          whileHover={reducedMotion ? undefined : { scale: 1.07, y: -6 }}
          whileTap={reducedMotion ? undefined : { scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
          className="relative w-[136px] h-[72px] sm:w-[160px] sm:h-[85px] md:w-[190px] md:h-[101px] lg:w-[220px] lg:h-[117px]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-[12%] top-[15%] bottom-0 rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(closest-side, rgba(36,48,196,0.22), transparent 100%)",
            }}
          />
          {renderCharacter("nia")}
          {renderCharacter("rio")}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
