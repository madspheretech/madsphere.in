"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence
} from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowRight, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import Image from "next/image";

const socialIconMap: Record<string, React.ReactNode> = {
  Ig: <Instagram className="w-[18px] h-[18px]" />,
  in: <Linkedin className="w-[18px] h-[18px]" />,
  Gm: <Mail className="w-[18px] h-[18px]" />,
  Wa: <MessageCircle className="w-[18px] h-[18px]" />
};
import Marquee from "@/components/Marquee";
import ExpertiseScroll from "@/components/ExpertiseScroll";
import { TextReveal, ScrollBlurReveal } from "@/components/Animations";
import { stagger } from "@/lib/motion";
import { heroCards, socials, process, clients, hero, blogPosts } from "@/data/site";
import SectionTag from "@/components/SectionTag";
import { ParallaxScrollFeatureSection } from "@/components/ui/parallax-scroll-feature-section";
import WorksSection from "@/components/WorksSection";
import dynamic from "next/dynamic";
const HeroCanvas = dynamic(() => import("@/components/HeroCanvas"), { ssr: false });

const whyChooseUsData = [
  {
    num: 1,
    label: "Valuing",
    highlight: "your time",
    explanation: "We respect your calendar. No bloated meetings or dragged timelines—just rapid prototyping, direct iteration, and swift launches.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    )
  },
  {
    num: 2,
    label: "Partnering in",
    highlight: "your success",
    explanation: "We view ourselves as strategic partners, not external vendors. Your product metrics and actual business growth are our core indicators of success.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  },
  {
    num: 3,
    label: "Delivering",
    highlight: "high-quality results",
    explanation: "Zero templates. Every line of code, animation transition, and visual element is custom crafted to elevate your brand to the highest premium tier.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    )
  },
  {
    num: 4,
    label: "Providing",
    highlight: "clear communication",
    explanation: "Direct Slack access, transparent milestone updates, and async video summaries. We cut through the standard agency fluff and keep it real.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    )
  },
  {
    num: 5,
    label: "Using the",
    highlight: "latest technology",
    explanation: "High-performance tech stacks (Next.js, Tailwind, Framer Motion) ensuring blazing fast page speeds, custom UI transitions, and perfect responsiveness.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    )
  },
  {
    num: 6,
    label: "Focusing on",
    highlight: "scalability",
    explanation: "Clean architectures built to scale from day one. Your digital platforms will remain robust as your user count and product features expand.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    )
  }
];

export default function HomeClient() {
  const router = useRouter();
  const heroRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [activePill, setActivePill] = useState(1);
  const currentPillData = whyChooseUsData.find(p => p.num === activePill) || whyChooseUsData[0];

  useEffect(() => {
    let active = true;
    setTimeout(() => { if (active) setMounted(true); }, 0);
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => {
      active = false;
      window.removeEventListener("resize", check);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePill((prev) => (prev >= whyChooseUsData.length ? 1 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const whyUsRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: mounted ? heroRef : undefined, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const textPointerEvents = useTransform(scrollYProgress, (value) => value >= 0.35 ? "none" : "auto");
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  return (
    <>
      <div className="relative overflow-x-clip">
      <section id="home" ref={heroRef} className="relative z-10 pt-28 px-4 sm:px-8 max-w-[1700px] mx-auto perspective-1200">

        <motion.div
          initial={{ opacity: 0, rotateX: 12, scale: 0.88, y: 80 }}
          animate={{ opacity: 1, rotateX: 0, scale: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ 
            scale: mounted ? heroScale : undefined
          }}
          className="relative w-full rounded-[24px] overflow-hidden shadow-2xl origin-center-top"
        >
          <div className="relative h-[85vh] min-h-[550px]">
            <motion.div style={{ y: mounted ? bgY : undefined }} className="absolute inset-0 scale-110">
              <Image
                src={hero.img}
                alt="Madsphere Cinematic Hero Background"
                fill
                priority
                unoptimized
                className="object-cover object-[78%_20%] md:object-center"
                sizes="100vw"
              />
            </motion.div>
            <HeroCanvas />
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/50" />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-[5] pointer-events-none" />

            <div className="absolute right-5 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-2 z-10">
              {socials.map(({ label, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, x: isDesktop ? 40 : 0, y: isDesktop ? 0 : 20, rotateY: isDesktop ? 45 : 0 }}
                  animate={{ opacity: 1, x: 0, y: 0, rotateY: 0 }}
                  transition={{ delay: 1.2 + i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 bg-white/70 backdrop-blur-md border border-zinc-200/50 rounded-lg flex items-center justify-center text-[#0B2E83] text-sm font-semibold dark:bg-white/10 dark:border-white/10 dark:text-white"
                  data-cursor
                >
                  {socialIconMap[label] || label}
                </motion.a>
              ))}
            </div>

            <motion.div style={{ y: mounted ? textY : undefined, opacity: mounted ? textOpacity : undefined, pointerEvents: mounted ? textPointerEvents : undefined, textShadow: "0 0 10px rgba(255, 255, 255, 0.95), 0 0 5px rgba(255, 255, 255, 0.95)" }} className="absolute left-6 right-6 bottom-[120px] md:bottom-[160px] md:left-8 md:right-auto z-20 max-w-2xl pointer-events-auto">
              <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-[#0B2E83] font-bold leading-[1.1] tracking-tight mb-3">
                <TextReveal>{hero.title}</TextReveal>
              </h1>
              <p className="text-xs md:text-base text-[#0B2E83]/85 max-w-lg leading-relaxed font-sans font-semibold block mb-6">
                {hero.subtitle}
              </p>
              <motion.button
                onClick={() => router.push('/contact')}
                whileHover="hover"
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 350, damping: 15 }}
                className="h-12 flex items-center bg-[#0047FF] hover:bg-blue-700 text-white rounded-full pl-6 pr-2 text-xs font-bold uppercase tracking-widest transition-colors shadow-lg shadow-blue-500/30 cursor-pointer shrink-0 w-fit pointer-events-auto relative z-30"
              >
                Get in Touch
                <motion.span
                  variants={{ hover: { x: 2 } }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="ml-3 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </motion.span>
              </motion.button>
            </motion.div>

            <motion.div
              variants={stagger(0.06)}
              initial="hidden"
              animate="show"
              className="absolute bottom-5 left-5 right-5 hidden md:flex justify-between gap-3 z-10"
            >
              {heroCards.map((card) => (
                <motion.div
                  key={card.id}
                  variants={{
                    hidden: { opacity: 0, y: 28 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
                    hover: {}
                  }}
                  whileHover="hover"
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex-1 flex items-center gap-3 bg-white/35 backdrop-blur-xl border border-white/25 rounded-xl px-3 py-2 cursor-pointer"
                  data-cursor
                >
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-zinc-800">
                    <img 
                      src={card.img} 
                      alt={card.label} 
                      className="w-full h-full object-cover" 
                    />
                    <motion.div 
                      variants={{
                        hover: { 
                          opacity: 0,
                          transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
                        }
                      }}
                      initial={{ opacity: 1 }}
                      className="absolute inset-0 flex pointer-events-none overflow-hidden"
                    >
                      <motion.div 
                        variants={{ hover: { x: "-110%" } }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="w-[28%] h-full bg-blue-500/40 backdrop-blur-[10px] border-r border-blue-400/20 shrink-0" 
                      />
                      <motion.div 
                        variants={{ hover: { x: "-120%" } }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="w-[22%] h-full bg-indigo-500/35 backdrop-blur-[10px] border-r border-indigo-400/20 shrink-0" 
                      />
                      <motion.div 
                        variants={{ hover: { x: "-130%" } }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="w-[26%] h-full bg-violet-500/30 backdrop-blur-[10px] border-r border-violet-400/15 shrink-0" 
                      />
                      <motion.div 
                        variants={{ hover: { x: "-140%" } }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="w-[24%] h-full bg-purple-500/35 backdrop-blur-[10px] shrink-0" 
                      />
                    </motion.div>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-white/60">({card.id})</p>
                    <p className="text-sm font-bold text-white leading-tight">{card.label}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div 
              className="absolute bottom-5 left-5 right-5 flex md:hidden overflow-hidden z-10 mask-gradient"
            >
              <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, repeatType: "loop", duration: 15, ease: "linear" }}
                className="flex gap-3 shrink-0 w-fit"
              >
                {[...heroCards, ...heroCards].map((card, idx) => (
                  <div
                    key={`${card.id}-${idx}`}
                    className="shrink-0 flex items-center gap-3 bg-white/35 backdrop-blur-xl border border-white/25 rounded-xl px-3 py-2 w-[180px]"
                  >
                    <div className="relative w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-zinc-800">
                      <img 
                        src={card.img} 
                        alt={card.label} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold text-white/60">({card.id})</p>
                      <p className="text-xs font-bold text-white leading-tight truncate">{card.label}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      <div className="relative z-10 mt-16 overflow-hidden">
        <div className="flex items-center justify-center py-3">
          <span className="text-[9px] font-bold tracking-[0.25em] uppercase text-zinc-400">Industries We Explore</span>
        </div>
        <Marquee items={clients} speed={50} />
      </div>

      <section className="relative z-10 py-32 px-6 md:px-16 bg-white dark:bg-[#070708]">
        <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center gap-8">
          <span className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500">
            <span className="w-1.5 h-1.5 bg-yellow-400 rounded-sm" /> About Us
          </span>
          
          <ScrollBlurReveal className="max-w-4xl">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-[1.15] text-zinc-900 dark:text-zinc-50 font-sans">
              We Play at the intersection of creativity &amp; engineering
            </h2>
          </ScrollBlurReveal>

          <ScrollBlurReveal className="max-w-2xl flex flex-col gap-6">
            <p className="text-lg md:text-xl font-medium text-zinc-800 dark:text-zinc-200 font-sans leading-relaxed">
              Our agency is a dedicated outreach to brands that aim to create stop-and-stare wonder.
            </p>
            <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 font-sans leading-relaxed">
              We bring the best of imagination and engineering in the same room to create innovative experiences for global audiences through digital and physical executions.
            </p>
          </ScrollBlurReveal>

          <motion.button
            onClick={() => router.push('/about')}
            whileHover="hover"
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 350, damping: 15 }}
            className="h-12 flex items-center bg-[#0047FF] hover:bg-blue-700 text-white rounded-full pl-6 pr-2 text-xs font-bold uppercase tracking-widest mt-4 shadow-lg shadow-blue-500/20 cursor-pointer shrink-0"
          >
            READ MORE
            <motion.span
              variants={{ hover: { x: 2 } }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="ml-3 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0"
            >
              <ArrowRight className="w-3.5 h-3.5 text-white" />
            </motion.span>
          </motion.button>
        </div>
      </section>

      {/* About Section - Hidden as requested
      <section id="about" className="relative z-10 py-28 px-6 md:px-16 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-4 flex flex-col gap-8">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500"
            >
              <span className="w-1.5 h-1.5 bg-yellow-400 rounded-sm" /> About Us
            </motion.span>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans"
            >
              A branding studio for founders and startups building something they actually believe in.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col gap-3"
            >
              {["Brand Strategy", "Creative Design", "Social Media", "Website Design", "Digital Marketing"].map((s, i) => (
                <div key={i} className="flex items-center gap-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  <span className="w-1 h-1 rounded-full bg-[#0047FF] shrink-0" />
                  {s}
                </div>
              ))}
            </motion.div>

            <motion.button
              onClick={() => router.push('/about')}
              whileHover="hover"
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 350, damping: 15 }}
              className="self-start flex items-center gap-0 bg-[#0047FF] hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-widest pl-5 pr-1.5 py-1.5 rounded-full transition-colors shadow-xl shadow-blue-500/20 cursor-pointer"
              data-cursor
            >
              Who we are
              <motion.span
                variants={{ hover: { x: 2 } }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="ml-3 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0"
              >
                <Play className="w-2.5 h-2.5 fill-white text-white ml-0.5" />
              </motion.span>
            </motion.button>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-10">
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.15] text-zinc-900 dark:text-zinc-50">
              <TextReveal>For brands that don&apos;t do ordinary.</TextReveal>
            </h2>

            <div className="flex flex-col sm:flex-row gap-4 h-[280px] sm:h-[380px]" style={{ perspective: "1000px" }}>
              <motion.div
                initial={{ opacity: 0, rotateY: isDesktop ? -25 : 0, x: isDesktop ? -50 : 0, y: isDesktop ? 0 : 40 }}
                whileInView={{ opacity: 1, rotateY: 0, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 min-h-0"
              >
                <Tilt3D className="w-full h-full rounded-xl overflow-hidden">
                  <ParallaxImg src="https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?q=80&w=900&fit=crop" alt="" className="w-full h-full" />
                </Tilt3D>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, rotateY: isDesktop ? 25 : 0, x: isDesktop ? 50 : 0, y: isDesktop ? 0 : 40 }}
                whileInView={{ opacity: 1, rotateY: 0, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="sm:w-[44%] min-h-0"
              >
                <Tilt3D className="w-full h-full rounded-xl overflow-hidden">
                  <ParallaxImg src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&fit=crop" alt="" className="w-full h-full" />
                </Tilt3D>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      */}

      <section ref={whyUsRef} className="relative z-10 py-32 px-6 md:px-16 bg-[#fcfcfc] dark:bg-[#070708]">
        <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center gap-12">
          
          <div className="flex flex-col items-center gap-4">
            <span className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500">
              <span className="w-1.5 h-1.5 bg-yellow-400 rounded-sm" /> Why Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 max-w-2xl leading-tight font-sans">
              There are thousands of agencies, why choose us?
            </h2>
          </div>

          <div className="relative w-full max-w-[500px] aspect-[2/1] flex items-end justify-center overflow-visible mt-12 mb-6">
            <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-0" viewBox="0 0 500 250">
              <path
                d="M 0,250 A 250,250 0 0 1 500,250"
                fill="none"
                stroke="#0047FF"
                strokeWidth="1.5"
              />
            </svg>

            <div className="absolute top-0 -translate-y-1/2 z-10 w-24 h-24 overflow-visible flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePill}
                  initial={{ x: 60, opacity: 0, scale: 0.9 }}
                  animate={{ x: 0, opacity: 1, scale: 1 }}
                  exit={{ x: -60, opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="w-24 h-24 rounded-full bg-[#0047FF] shadow-2xl shadow-blue-500/30 flex items-center justify-center text-white cursor-pointer overflow-hidden"
                >
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="flex items-center justify-center w-full h-full"
                  >
                    {currentPillData.icon}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="min-h-[140px] md:min-h-[100px] flex items-center justify-center w-full max-w-3xl mt-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePill}
                initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="flex flex-col gap-4 text-center"
              >
                <p className="text-base md:text-lg font-semibold text-zinc-950 dark:text-zinc-100 font-sans leading-relaxed">
                  {currentPillData.label} <span className="text-[#0047FF] font-bold">{currentPillData.highlight}</span>
                </p>
                <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 font-sans leading-relaxed">
                  {currentPillData.explanation}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.08
                }
              }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full mt-6"
          >
            {whyChooseUsData.map((pill) => {
              const isActive = activePill === pill.num;
              return (
                <motion.div
                  key={pill.num}
                  onClick={() => setActivePill(pill.num)}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-3 px-6 py-4 rounded-full border transition-all duration-300 font-sans text-xs font-semibold cursor-pointer shadow-sm ${
                    isActive 
                      ? "border-[#0047FF] bg-[#0047FF]/5 dark:bg-[#0047FF]/10 text-[#0047FF] shadow-md shadow-blue-500/5" 
                      : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#070708]/80 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 hover:shadow-md"
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 transition-colors ${
                    isActive ? "bg-[#0047FF] text-white" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
                  }`}>
                    {pill.num}
                  </span>
                  <span>
                    {pill.label} <strong className={`font-bold transition-colors ${isActive ? "text-[#0047FF]" : "text-zinc-950 dark:text-white"}`}>{pill.highlight}</strong>
                  </span>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </section>

      <section id="services" className="relative z-10">
        <ExpertiseScroll />
      </section>

      <WorksSection />

      <div className="process-section-wrapper w-full relative z-10">
        <ParallaxScrollFeatureSection steps={process} />
      </div>

      {/*
      <section className="relative z-10 py-28 px-6 md:px-16 bg-zinc-50 dark:bg-[#0a0a0a] border-t border-zinc-100 dark:border-zinc-800">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500"
            >
              <span className="w-1.5 h-1.5 bg-yellow-400 rounded-sm" /> Behind the studio
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.15] text-zinc-900 dark:text-zinc-50">
              <TextReveal>We started this because we thought brands deserved more.</TextReveal>
            </h2>
            <div className="flex flex-col gap-5 text-sm md:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans max-w-2xl">
              <p>MadSphere started with two people who were tired of seeing the same brand templates on every website. Same layouts. Same fonts. Same promise of &ldquo;we&rsquo;ll make you stand out&rdquo; &mdash; from agencies that all look the same.</p>
              <p>We wanted to build something different. A studio that treats every project like it matters, because to the person building that brand, it does.</p>
              <p>Are we young? Sure. But we&apos;re obsessive about the details. We&apos;re building this for founders who feel the same way about their work as we do about ours.</p>
            </div>
            <motion.button
              onClick={() => router.push('/about')}
              whileHover="hover"
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 350, damping: 15 }}
              className="self-start flex items-center gap-0 bg-zinc-900 dark:bg-zinc-100 hover:bg-black dark:hover:bg-white text-white dark:text-zinc-900 rounded-full pl-5 pr-1.5 py-1.5 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer shadow-lg"
              data-cursor
            >
              Meet the team
              <motion.span
                variants={{ hover: { x: 2 } }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="ml-3 w-6 h-6 rounded-full bg-white/20 dark:bg-black/10 flex items-center justify-center shrink-0"
              >
                <ArrowRight className="w-3 h-3 text-white dark:text-zinc-900" />
              </motion.span>
            </motion.button>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4" style={{ perspective: "1000px" }}>
            <motion.div initial={{ opacity: 0, y: 40, rotateY: -15 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
              <Tilt3D className="w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&fit=crop" alt="Founder" className="w-full h-full object-cover" />
              </Tilt3D>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 60, rotateY: 15 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }} className="mt-10">
              <Tilt3D className="w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&fit=crop" alt="Co-Founder" className="w-full h-full object-cover" />
              </Tilt3D>
            </motion.div>
          </div>

        </div>
      </section>
      */}

      {/*
      <section className="relative z-10 py-24 px-6 md:px-16 bg-zinc-50 dark:bg-[#070708] border-t border-zinc-100 dark:border-zinc-900/50">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="flex flex-col gap-4">
              <SectionTag label="Trends & Insights" />
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50 leading-none">
                <TextReveal>The MadSphere Journal.</TextReveal>
              </h2>
              <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 max-w-md leading-relaxed font-sans mt-2">
                Stay ahead of the curve with our thoughts, strategies, and industry trends on branding and design.
              </p>
            </div>
            
            <motion.button
              onClick={() => router.push('/blog')}
              whileHover="hover"
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 350, damping: 15 }}
              className="h-12 self-start md:self-end flex items-center bg-[#0047FF] hover:bg-blue-700 text-white rounded-full pl-6 pr-2 text-xs font-bold uppercase tracking-widest transition-colors shadow-lg shadow-blue-500/20 cursor-pointer shrink-0"
            >
              View All Insights
              <motion.span
                variants={{ hover: { x: 2 } }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="ml-3 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.span>
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {(blogPosts || []).slice(0, 3).map((post: any, idx: number) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                onClick={() => router.push(`/blog/${post.slug}`)}
                className="group cursor-pointer flex flex-col gap-6"
              >
                <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 relative">
                  <img
                    src={post.coverImg || "/hero_gradient_bg.png"}
                    alt={post.title}
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src.includes('hero_gradient_bg.png')) return;
                      target.src = "/hero_gradient_bg.png";
                    }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    <span>{post.date}</span>
                    <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    <span>{post.author}</span>
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 group-hover:text-[#0047FF] transition-colors leading-tight">
                    {post.title}
                  </h3>

                  <p className="text-sm text-zinc-500 dark:text-zinc-400 font-sans leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-900 dark:text-white mt-2 group-hover:text-[#0047FF] transition-colors">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      */}

      <section className="relative z-10 py-16 md:py-28 px-6 md:px-16 bg-white dark:bg-[#070708]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            <div className="flex flex-col gap-6 lg:sticky lg:top-32">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500"
              >
                <span className="w-1.5 h-1.5 bg-yellow-400 rounded-sm" /> Get In Touch
              </motion.span>

              <h2 className="text-4xl md:text-6xl font-bold leading-[1.1] tracking-tighter text-zinc-900 dark:text-zinc-50">
                <TextReveal>Let&apos;s keep in touch.</TextReveal>
              </h2>

              <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 font-sans leading-relaxed max-w-sm">
                Tell us what you&apos;re building and where you want to take it. We&apos;ll come back to you within 24 hours.
              </p>

              <div className="flex flex-col gap-3 mt-2">
                {["hello@madsphere.in", "Mumbai, India"].map((item, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="text-sm font-medium text-zinc-400 dark:text-zinc-500"
                  >
                    {item}
                  </motion.p>
                ))}
              </div>
            </div>

            <HomeContactForm />
          </div>
        </div>
      </section>

    </div>
    </>
  );
}

function HomeContactForm() {
  const [hcf, setHcf] = useState({ name: "", email: "", company: "", service: "", message: "" });
  const [hcfSubmitting, setHcfSubmitting] = useState(false);
  const [hcfSuccess, setHcfSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setHcf(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHcfSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(hcf),
      });
      if (res.ok) {
        setHcfSuccess(true);
        setHcf({ name: "", email: "", company: "", service: "", message: "" });
        setTimeout(() => setHcfSuccess(false), 5000);
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch {
      alert("An error occurred. Please try again.");
    } finally {
      setHcfSubmitting(false);
    }
  };

  const inp = "w-full px-5 py-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-600 outline-none focus:border-[#0047FF] focus:bg-white dark:focus:bg-zinc-900 transition-all duration-300 text-sm font-medium";

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input required name="name" value={hcf.name} onChange={handleChange} type="text" placeholder="Write your name" className={inp} />
        <input required name="email" value={hcf.email} onChange={handleChange} type="email" placeholder="Write your email" className={inp} />
      </div>

      <input name="company" value={hcf.company} onChange={handleChange} type="text" placeholder="Your company or brand name" className={inp} />

      <div className="relative">
        <select
          required name="service" value={hcf.service} onChange={handleChange}
          className={`${inp} appearance-none cursor-pointer pr-12 ${!hcf.service ? "text-zinc-400 dark:text-zinc-600" : ""}`}
        >
          <option value="" disabled>What can we help you with?</option>
          <option value="Brand Strategy">Brand Strategy</option>
          <option value="Creative Design">Creative Design</option>
          <option value="Website Design">Website Design</option>
          <option value="Social Media Marketing">Social Media Marketing</option>
          <option value="Digital Marketing">Digital Marketing</option>
          <option value="Video Production">Video Production</option>
          <option value="Something Else">Something Else</option>
        </select>
        <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 3.5L5 6.5L8 3.5" stroke="#71717a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      </div>

      <textarea required name="message" value={hcf.message} onChange={handleChange} placeholder="Tell us a bit about your project..." rows={5} className={`${inp} resize-none`} />

      <motion.button
        type="submit"
        disabled={hcfSubmitting || hcfSuccess}
        whileHover="hover"
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 350, damping: 15 }}
        className={`h-12 self-start flex items-center rounded-full pl-6 pr-2 text-white font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer shadow-xl ${hcfSuccess ? "bg-green-500 hover:bg-green-600 shadow-green-500/20" : "bg-[#0047FF] hover:bg-blue-700 shadow-blue-500/20"} disabled:opacity-70`}
      >
        {hcfSubmitting ? "Sending..." : hcfSuccess ? "Message sent" : "Send Message"}
        <motion.span
          variants={{ hover: { x: 2 } }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="ml-3 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0"
        >
          {hcfSubmitting ? (
            <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <ArrowRight className="w-3.5 h-3.5 text-white" />
          )}
        </motion.span>
      </motion.button>
    </motion.form>
  );
}