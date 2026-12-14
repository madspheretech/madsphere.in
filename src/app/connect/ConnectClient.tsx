"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import "./connect.css";

type StageState =
  | "hero"
  | "explore"
  | "social"
  | "call"
  | "like"
  | "email"
  | "inquiry"
  | "success";

type Speaker = "rio" | "nia" | "both";
type EffectType = "none" | "globe" | "flash-hearts" | "ring" | "sparkle" | "plane" | "stars" | "check";
type ToastKind = "success" | "info" | "contact";

interface ToastPayload {
  id: number;
  kind: ToastKind;
  message: string;
}

interface StageContextValue {
  state: StageState;
  nonce: number;
  bubbleOverride?: string;
  hold: (s: StageState) => void;
  release: (s: StageState) => void;
  pulse: (s: StageState, opts?: { bubble?: string; ms?: number }) => void;
  toast?: ToastPayload;
  showToast: (message: string, kind?: ToastKind) => void;
}

const CARD_CONFIG = {
  brandName: "MadSphere",
  tagline: "We're MadSphere. Let's make something amazing together.",
  website: "https://madsphere.in",
  instagram: "https://www.instagram.com/madsphere.co/",
  linkedin: "https://www.linkedin.com/company/madsphere/",
  phone: "+91 861 985 2610",
  email: "hello@madsphere.in",
  inquiry: "/contact",
  pageUrl: "https://madsphere.in/connect",
  showUnconfigured: true,
  vcard: {
    organisation: "MadSphere",
    firstName: "",
    lastName: "",
    title: "Creative Marketing Agency",
    city: "Mumbai",
    region: "Maharashtra",
    country: "India",
    note: "Brand strategy · Social media · Creative production · Websites & UI/UX",
  },
  logo: "/connect/logo/madsphere-logo.svg",
  reactionsPath: "/connect/reactions",
  peek: {
    rio: "/connect/mascots/rio-02-peek-sm.webp",
    nia: "/connect/mascots/nia-02-peek-sm.webp",
  },
};

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const REACTION_DIMENSIONS: Record<string, { w: number; h: number; cx: number; below: number }> = {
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

const STAGE_SCRIPTS: Record<StageState, { bubble?: string; speaker: Speaker; effect: EffectType }> = {
  hero: { speaker: "nia", effect: "none" },
  explore: { bubble: "See what we do!", speaker: "rio", effect: "globe" },
  social: { bubble: "Let's get social!", speaker: "nia", effect: "flash-hearts" },
  call: { bubble: "Let's talk!", speaker: "rio", effect: "ring" },
  like: { bubble: "Let's connect!", speaker: "nia", effect: "sparkle" },
  email: { bubble: "We're all ears!", speaker: "nia", effect: "plane" },
  inquiry: { bubble: "Let's create together!", speaker: "both", effect: "stars" },
  success: { bubble: "Done!", speaker: "nia", effect: "check" },
};

const STAGE_STATES = Object.keys(STAGE_SCRIPTS) as StageState[];

const STAGE_GEOMETRY = {
  base: 1240,
  rioX: 0.33,
  niaX: 0.675,
  ratio: 0.53,
};

const BUBBLE_POSITIONS: Record<
  Speaker,
  { left: number; width: number; top: number; justify: string; tail: "br" | "bl" | "b" }
> = {
  rio: { left: 0.005, width: 0.34, top: 0.012, justify: "flex-end", tail: "br" },
  nia: { left: 0.64, width: 0.355, top: 0.02, justify: "flex-start", tail: "bl" },
  both: { left: 0.12, width: 0.76, top: 0, justify: "center", tail: "b" },
};

const cqw = (v: number) => `${+(v * 100).toFixed(3)}cqw`;
const reactionSrc = (who: "rio" | "nia", state: StageState) => `${CARD_CONFIG.reactionsPath}/${who}-${state}.webp`;
const reactionSrcSet = (who: "rio" | "nia", state: StageState) =>
  `${CARD_CONFIG.reactionsPath}/${who}-${state}-sm.webp 400w, ${reactionSrc(who, state)} ${
    REACTION_DIMENSIONS[`${who}-${state}`].w
  }w`;
const REACTION_SIZES = "(max-width: 639px) 48vw, (max-width: 1023px) 380px, 470px";

function useMediaQuery(query: string, fallback = false) {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia(query).matches,
    () => fallback
  );
}

const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)");

function trackEvent(event: string, data: Record<string, unknown> = {}) {
  const win = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (cmd: string, ev: string, params: Record<string, unknown>) => void;
    plausible?: (ev: string, opts: { props: Record<string, unknown> }) => void;
  };
  win.dataLayer?.push({ event, ...data });
  win.gtag?.("event", event, data);
  win.plausible?.(event, { props: data });
  window.dispatchEvent(new CustomEvent("madsphere:track", { detail: { event, ...data } }));
}

function haptic(ms = 8) {
  try {
    navigator.vibrate?.(ms);
  } catch {
    // ignore unsupported browsers
  }
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

const getPageUrl = () => CARD_CONFIG.pageUrl || window.location.href.split("#")[0];

async function shareCard(): Promise<"shared" | "copied" | "cancelled" | "failed"> {
  const payload = {
    title: `${CARD_CONFIG.brandName} · Digital card`,
    text: CARD_CONFIG.tagline,
    url: getPageUrl(),
  };
  if (navigator.share) {
    try {
      await navigator.share(payload);
      return "shared";
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return "cancelled";
    }
  }
  return (await copyText(payload.url)) ? "copied" : "failed";
}

const escapeVCard = (val: string) =>
  val.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");

function buildVCard(): string {
  const c = CARD_CONFIG;
  const v = c.vcard;
  const fullName = [v.firstName, v.lastName].filter(Boolean).join(" ");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeVCard(v.lastName)};${escapeVCard(v.firstName || (fullName ? "" : v.organisation))};;;`,
    `FN:${escapeVCard(fullName || v.organisation)}`,
    `ORG:${escapeVCard(v.organisation)}`,
  ];
  if (v.title) lines.push(`TITLE:${escapeVCard(v.title)}`);
  if (c.phone) lines.push(`TEL;TYPE=WORK,VOICE:${c.phone.replace(/\s+/g, "")}`);
  if (c.email) lines.push(`EMAIL;TYPE=INTERNET,WORK:${c.email}`);
  if (c.website) lines.push(`URL;TYPE=Website:${c.website}`);
  if (c.instagram) lines.push(`X-SOCIALPROFILE;TYPE=instagram:${c.instagram}`);
  if (c.linkedin) lines.push(`X-SOCIALPROFILE;TYPE=linkedin:${c.linkedin}`);
  if (v.city || v.region || v.country) {
    lines.push(`ADR;TYPE=WORK:;;${escapeVCard(v.city)};${escapeVCard(v.region)};;${escapeVCard(v.country)}`);
  }
  const note = [v.note, `Digital card: ${getPageUrl()}`, c.instagram && `Instagram: ${c.instagram}`]
    .filter(Boolean)
    .join("\n");
  lines.push(`NOTE:${escapeVCard(note)}`);
  lines.push("END:VCARD");
  return lines.join("\r\n");
}

function downloadVCard(): boolean {
  try {
    const blob = new Blob([buildVCard()], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${CARD_CONFIG.brandName}.vcf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return true;
  } catch {
    return false;
  }
}

function formatIndianPhone(phone: string): string {
  const m = phone.replace(/[^\d+]/g, "").match(/^\+91(\d{5})(\d{5})$/);
  return m ? `+91 ${m[1]} ${m[2]}` : phone;
}

const StageContext = createContext<StageContextValue | null>(null);

function StageProvider({ children }: { children: React.ReactNode }) {
  const [held, setHeld] = useState<StageState | null>(null);
  const [pulsed, setPulsed] = useState<{ s: StageState; bubble?: string } | null>(null);
  const [nonce, setNonce] = useState(0);
  const [toast, setToast] = useState<ToastPayload | undefined>();
  const pulseTimer = useRef<number | undefined>(undefined);
  const toastTimer = useRef<number | undefined>(undefined);

  const hold = useCallback((s: StageState) => {
    setHeld((prev) => {
      if (prev !== s) setNonce((n) => n + 1);
      return s;
    });
  }, []);

  const release = useCallback((s: StageState) => {
    setHeld((prev) => (prev === s ? null : prev));
  }, []);

  const pulse = useCallback((s: StageState, opts: { bubble?: string; ms?: number } = {}) => {
    window.clearTimeout(pulseTimer.current);
    setPulsed({ s, bubble: opts.bubble });
    setNonce((n) => n + 1);
    pulseTimer.current = window.setTimeout(() => setPulsed(null), opts.ms ?? 2400);
  }, []);

  const showToast = useCallback((message: string, kind: ToastKind = "success") => {
    window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), kind, message });
    toastTimer.current = window.setTimeout(() => setToast(undefined), kind === "contact" ? 3200 : 2400);
  }, []);

  useEffect(() => {
    return () => {
      window.clearTimeout(pulseTimer.current);
      window.clearTimeout(toastTimer.current);
    };
  }, []);

  const state: StageState = pulsed?.s ?? held ?? "hero";
  const value = useMemo<StageContextValue>(
    () => ({
      state,
      nonce,
      bubbleOverride: pulsed?.bubble,
      hold,
      release,
      pulse,
      toast,
      showToast,
    }),
    [state, nonce, pulsed, hold, release, pulse, toast, showToast]
  );

  return <StageContext.Provider value={value}>{children}</StageContext.Provider>;
}

function useStage(): StageContextValue {
  const ctx = useContext(StageContext);
  if (!ctx) throw new Error("useStage must be used inside <StageProvider>");
  return ctx;
}

function useTileInteraction(stateKey: StageState) {
  const { hold, release, pulse } = useStage();
  return useMemo(
    () => ({
      onPointerEnter: (e: React.PointerEvent) => {
        if (e.pointerType === "mouse") hold(stateKey);
      },
      onPointerLeave: (e: React.PointerEvent) => {
        if (e.pointerType === "mouse") release(stateKey);
      },
      onPointerDown: (e: React.PointerEvent) => {
        if (e.pointerType !== "mouse") pulse(stateKey);
      },
      onFocus: (e: React.FocusEvent) => {
        if (e.target.matches?.(":focus-visible")) hold(stateKey);
      },
      onBlur: () => release(stateKey),
    }),
    [stateKey, hold, release, pulse]
  );
}

function useMagneticPull(strength = 0.18, maxPx = 10) {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.6 });
  const enabled = fine && !reduced;

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!enabled || e.pointerType !== "mouse") return;
      const r = e.currentTarget.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * strength;
      const dy = (e.clientY - (r.top + r.height / 2)) * strength;
      rawX.set(Math.max(-maxPx, Math.min(maxPx, dx)));
      rawY.set(Math.max(-maxPx, Math.min(maxPx, dy)));
    },
    [enabled, strength, maxPx, rawX, rawY]
  );

  const onPointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return { style: { x, y }, onPointerMove, onPointerLeave, enabled };
}

function useLinkAction({
  id,
  state,
  href,
  fallbackCopy,
  fallbackLabel,
}: {
  id: string;
  state: StageState;
  href: string;
  fallbackCopy?: string;
  fallbackLabel?: string;
}) {
  const { pulse, showToast } = useStage();
  return useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      trackEvent(`cta_${id}`, { href: href || null });
      haptic();
      pulse(state);
      if (!href) {
        e.preventDefault();
        showToast("Coming soon — this link is being set up.", "info");
      } else if (fallbackCopy && /^(tel|mailto):/.test(href)) {
        let leftApp = false;
        const markLeft = () => {
          leftApp = true;
        };
        window.addEventListener("blur", markLeft, { once: true });
        document.addEventListener("visibilitychange", markLeft, { once: true });
        window.setTimeout(async () => {
          window.removeEventListener("blur", markLeft);
          document.removeEventListener("visibilitychange", markLeft);
          if (!leftApp && (await copyText(fallbackCopy))) {
            showToast(`${fallbackLabel ?? "Copied"}: ${fallbackCopy}`, "success");
          }
        }, 1200);
      }
    },
    [id, state, href, fallbackCopy, fallbackLabel, pulse, showToast]
  );
}

/* ── SVG Icons & Doodles ── */

const strokeDefaults = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const iconSvgProps = (props: { className?: string; title?: string }) => ({
  viewBox: "0 0 24 24",
  className: props.className,
  "aria-hidden": !props.title || undefined,
  role: props.title ? ("img" as const) : undefined,
  focusable: false,
});

function GlobeIcon({ spin = false, className }: { spin?: boolean; className?: string }) {
  return (
    <svg {...iconSvgProps({ className })}>
      <g {...strokeDefaults}>
        <circle cx="12" cy="12" r="10" />
        <motion.ellipse
          cx="12"
          cy="12"
          ry="10"
          initial={false}
          animate={spin ? { rx: [4.4, 1, 8, 4.4] } : { rx: 4.4 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        />
        <path d="M3 8.5h18M3 15.5h18" />
      </g>
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg {...iconSvgProps({ className })}>
      <g {...strokeDefaults}>
        <rect x="2" y="2" width="20" height="20" rx="6" />
        <circle cx="12" cy="12" r="4.6" />
        <circle cx="17.7" cy="6.4" r="1.2" stroke="none" fill="currentColor" />
      </g>
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg {...iconSvgProps({ className })}>
      <path
        {...strokeDefaults}
        d="M5.4 2.9q1.5-1.3 2.8.3l2.1 3.5q.8 1.3-.3 2.4L8.6 10.5a13.3 13.3 0 0 0 5 5l1.5-1.5q1.1-1 2.4-.3l3.4 2.1q1.7 1.3.4 2.9l-1.6 1.8q-1.6 1.6-4.1.9C9.5 19.6 4.4 14.5 2.6 8.5q-.8-2.5.9-4.1Z"
      />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg {...iconSvgProps({ className })}>
      <g {...strokeDefaults}>
        <rect x="2" y="2" width="20" height="20" rx="2.6" />
        <circle cx="7" cy="7" r="1.4" stroke="none" fill="currentColor" />
        <path strokeWidth="2.4" d="M7 11v6.6M11.5 11v6.6M11.5 14c0-4.7 6-4.9 6-.5v4.1" />
      </g>
    </svg>
  );
}

function MailIcon({ open = false, className }: { open?: boolean; className?: string }) {
  return (
    <svg {...iconSvgProps({ className })} style={{ overflow: "visible" }}>
      <g {...strokeDefaults}>
        <rect x="2" y="4.5" width="20" height="15" rx="2.6" />
        <motion.path
          d="m3 6 9 7 9-7"
          style={{ originX: "50%", originY: "6px", transformBox: "view-box" }}
          initial={false}
          animate={{ scaleY: open ? -0.9 : 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
        />
      </g>
    </svg>
  );
}

function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg {...iconSvgProps({ className })}>
      <path {...strokeDefaults} d="M5 19 19 5M6 5h13v13" />
    </svg>
  );
}

function CopyIcon({ className }: { className?: string }) {
  return (
    <svg {...iconSvgProps({ className })}>
      <g {...strokeDefaults}>
        <rect x="8" y="8" width="13" height="13" rx="2" />
        <path d="M15 5c0-1.4-.6-2-2-2H5Q3 3 3 5v8q0 2 2 2" />
      </g>
    </svg>
  );
}

function CheckIcon({ draw = false, className }: { draw?: boolean; className?: string }) {
  return (
    <svg {...iconSvgProps({ className })}>
      <motion.path
        {...strokeDefaults}
        strokeWidth={2.2}
        d="M4 12l5 5L20 6"
        initial={draw ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
      />
    </svg>
  );
}

function SaveContactIcon({ className }: { className?: string }) {
  return (
    <svg {...iconSvgProps({ className })}>
      <path {...strokeDefaults} d="M5 21V4q0-2 2-2h10q2 0 2 2v17l-7-4zM9 9h6m-3-3v6" />
    </svg>
  );
}

function ShareIcon({ className }: { className?: string }) {
  return (
    <svg {...iconSvgProps({ className })}>
      <g {...strokeDefaults}>
        <circle cx="5" cy="12" r="3" />
        <circle cx="18" cy="5" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m7.8 10.5 7.5-4m-7.5 7 7.5 4" />
      </g>
    </svg>
  );
}

function PlaneIcon({ className }: { className?: string }) {
  return (
    <svg {...iconSvgProps({ className })}>
      <path {...strokeDefaults} d="M2 10 22 2l-8 20-3.5-8.5L2 10ZM10.5 13.5 22 2" />
    </svg>
  );
}

function PointerCursorIcon({ className }: { className?: string }) {
  return (
    <svg {...iconSvgProps({ className })}>
      <path
        d="M5 3l13 7.2-5.6 1.5 3.4 6.1-2.6 1.4-3.4-6.1L5.6 17Z"
        fill="#fff"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const doodleSvgProps = {
  viewBox: "0 0 100 100",
  "aria-hidden": true as const,
  focusable: false,
};

const doodleStroke = {
  stroke: "currentColor",
  strokeWidth: 6,
  fill: "none",
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

function CoralStarDoodle(props: React.ComponentProps<typeof motion.svg>) {
  return (
    <motion.svg {...doodleSvgProps} {...props}>
      <path
        fill="var(--coral)"
        d="M50 1Q54 46 99 50Q54 54 50 99Q46 54 1 50Q46 46 50 1"
      />
    </motion.svg>
  );
}

function BurstLinesDoodle({ className }: { className?: string }) {
  return (
    <svg {...doodleSvgProps} className={className}>
      <path {...doodleStroke} d="M15 51 23 12M39 64 68 29M53 85 90 69" />
    </svg>
  );
}

function RingWavesDoodle({ className }: { className?: string }) {
  return (
    <svg {...doodleSvgProps} className={className}>
      <path
        {...doodleStroke}
        d="M13 35Q0 51 13 67M25 42Q18 51 25 60M87 35Q100 51 87 67M75 42Q82 51 75 60"
      />
    </svg>
  );
}

function HeartDoodle({ className }: { className?: string }) {
  return (
    <svg {...doodleSvgProps} className={className}>
      <path
        {...doodleStroke}
        stroke="var(--coral)"
        strokeWidth={7}
        d="M50 84C8 56 10 22 32 20C42 19 48 27 50 33C52 27 58 19 68 20C90 22 92 56 50 84Z"
      />
    </svg>
  );
}

function CurvedArrowRightDoodle({ className }: { className?: string }) {
  return (
    <svg {...doodleSvgProps} className={className}>
      <path {...doodleStroke} d="M8 14Q13 72 89 76M66 55 90 76 64 91" />
    </svg>
  );
}

function CurvedArrowLeftDoodle({ className }: { className?: string }) {
  return (
    <svg {...doodleSvgProps} className={className}>
      <path {...doodleStroke} d="M89 10Q85 65 8 79M25 53 8 79 40 90" />
    </svg>
  );
}

/* ── Main Page Sections ── */

function CardHeader() {
  const { pulse, showToast } = useStage();
  const saveHover = useTileInteraction("success");
  const [shareKey, setShareKey] = useState(0);

  const handleSaveContact = () => {
    haptic(12);
    trackEvent("cta_save_contact");
    if (downloadVCard()) {
      pulse("success", { bubble: "Saved!" });
      showToast("Contact card downloaded", "contact");
    } else {
      showToast("Couldn't create the contact card on this browser.", "info");
    }
  };

  const handleShare = async () => {
    haptic(10);
    setShareKey((k) => k + 1);
    trackEvent("cta_share");
    const res = await shareCard();
    if (res === "shared") {
      pulse("success", { bubble: "Thanks for sharing!" });
    } else if (res === "copied") {
      pulse("success", { bubble: "Link copied!" });
      showToast("Link copied — paste it anywhere", "success");
    } else if (res === "failed") {
      showToast("Sharing isn’t available here. Copy the address bar link instead.", "info");
    }
  };

  return (
    <motion.header
      className="flex items-center justify-between gap-3"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
    >
      <a href="#top" className="logo-link" aria-label={`${CARD_CONFIG.brandName} — home`}>
        <img
          src={CARD_CONFIG.logo}
          alt={CARD_CONFIG.brandName}
          width={1088}
          height={110}
          className="logo"
          fetchPriority="high"
        />
      </a>
      <div className="flex items-center gap-2">
        <motion.button
          type="button"
          className="hbtn"
          onClick={handleSaveContact}
          whileTap={{ scale: 0.94 }}
          {...saveHover}
          aria-label="Save our contact"
        >
          <SaveContactIcon className="h-[22px] w-[22px]" />
          <span className="hbtn__label">Save Contact</span>
        </motion.button>
        <motion.button
          type="button"
          className="hbtn hbtn--icon"
          onClick={handleShare}
          whileTap={{ scale: 0.92 }}
          aria-label="Share this page"
        >
          <motion.span
            key={shareKey}
            className="block h-[22px] w-[22px]"
            initial={shareKey ? { scale: 0.6, rotate: -20 } : false}
            animate={{ scale: [0.6, 1.25, 1], rotate: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          >
            <ShareIcon className="h-full w-full" />
          </motion.span>
        </motion.button>
      </div>
    </motion.header>
  );
}

const headlineWordVariants = {
  hidden: { opacity: 0, y: "0.35em" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.12 + i * 0.07, duration: 0.55, ease: EASE_OUT_EXPO },
  }),
};

function HeadlineSection() {
  const words = [
    { t: "Hey,", blue: false, underline: false },
    { t: "you", blue: true, underline: false },
    { t: "found", blue: true, underline: false },
    { t: "us!", blue: true, underline: true },
  ];

  return (
    <div className="headline-wrap">
      <h1 className="headline" aria-label="Hey, you found us!">
        {words.map((w, i) => (
          <motion.span
            key={w.t}
            className={`hw${w.blue ? " hw--blue" : ""}`}
            custom={i}
            variants={headlineWordVariants}
            initial="hidden"
            animate="show"
            aria-hidden="true"
          >
            {w.t}
            {w.underline && (
              <svg
                className="hw__underline"
                viewBox="0 0 156 22"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M4 16 Q80 -2 151 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.75, duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
                />
              </svg>
            )}
          </motion.span>
        ))}
      </h1>
      <motion.p
        className="tagline"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        {CARD_CONFIG.tagline}
      </motion.p>
    </div>
  );
}

function Character({
  who,
  state,
  entranceDelay,
}: {
  who: "rio" | "nia";
  state: StageState;
  entranceDelay: number;
}) {
  const reduced = useReducedMotion();
  const originX = who === "rio" ? STAGE_GEOMETRY.rioX : STAGE_GEOMETRY.niaX;
  const charLabel = who === "rio" ? "Rio" : "Nia";
  const dims = REACTION_DIMENSIONS[`${who}-${state}`];
  const widthRatio = dims.w / STAGE_GEOMETRY.base;

  return (
    <motion.div
      className="absolute inset-0"
      style={{ zIndex: who === "rio" ? 3 : 2 }}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: cqw(0.06) }}
      animate={{ opacity: 1, y: cqw(0) }}
      transition={{ delay: entranceDelay, duration: 0.55, ease: EASE_OUT_EXPO }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ originX, originY: 1 }}
        animate={reduced ? undefined : { scale: [1, 1.008, 1] }}
        transition={{
          duration: who === "rio" ? 4.2 : 4.9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.6,
        }}
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={state}
            src={reactionSrc(who, state)}
            srcSet={reactionSrcSet(who, state)}
            sizes={REACTION_SIZES}
            alt=""
            draggable={false}
            decoding="async"
            width={dims.w}
            height={dims.h}
            className="mascot absolute max-w-none select-none"
            style={{
              width: cqw(widthRatio),
              height: "auto",
              left: cqw(originX - dims.cx * widthRatio),
              bottom: cqw(-dims.below / STAGE_GEOMETRY.base),
            }}
            data-character={charLabel}
            initial={{ opacity: 0, y: cqw(0.012) }}
            animate={{ opacity: 1, y: cqw(0) }}
            exit={{ opacity: 0, transition: { duration: 0.16 } }}
            transition={{
              opacity: { duration: 0.18 },
              y: { type: "spring", stiffness: 520, damping: 26 },
            }}
          />
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

function SpeechBubble({ text, speaker }: { text: string; speaker: Speaker }) {
  const pos = BUBBLE_POSITIONS[speaker];
  return (
    <div
      className="absolute z-20 flex"
      style={{
        left: cqw(pos.left),
        width: cqw(pos.width),
        top: cqw(pos.top),
        justifyContent: pos.justify,
      }}
    >
      <motion.div
        className="bubble relative"
        data-tail={pos.tail}
        initial={{ opacity: 0, scale: 0.6, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.85, y: -4, transition: { duration: 0.14 } }}
        transition={{ type: "spring", stiffness: 560, damping: 24 }}
      >
        {text}
      </motion.div>
    </div>
  );
}

function StageEffect({ state, nonce }: { state: StageState; nonce: number }) {
  const effect = STAGE_SCRIPTS[state].effect;
  const key = `${state}-${nonce}`;
  const baseCls = "absolute pointer-events-none";

  switch (effect) {
    case "globe":
      return (
        <motion.div
          key={key}
          className={baseCls}
          style={{ left: cqw(0.075), top: cqw(0.18), width: cqw(0.075), height: cqw(0.075) }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
        >
          <motion.div
            className="h-full w-full text-[var(--blue)]"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2.4, ease: "linear", repeat: Infinity }}
          >
            <GlobeIcon spin className="h-full w-full" />
          </motion.div>
          <motion.div
            className="absolute text-[var(--navy)]"
            style={{ width: "62%", height: "62%", left: "70%", top: "70%" }}
            initial={{ x: 18, y: 18, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1, scale: [1, 1, 0.82, 1] }}
            transition={{ duration: 0.7, times: [0, 0.6, 0.8, 1], ease: EASE_OUT_EXPO }}
          >
            <PointerCursorIcon className="h-full w-full" />
          </motion.div>
        </motion.div>
      );

    case "flash-hearts":
      return (
        <motion.div key={key} className={`${baseCls} inset-0`} exit={{ opacity: 0 }}>
          <motion.div
            className="absolute rounded-full bg-white"
            style={{ left: cqw(0.66), top: cqw(0.165), width: cqw(0.25), height: cqw(0.25) }}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: [0, 0.95, 0], scale: [0.3, 1.2, 1.5] }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
          {[0, 1, 2, 3].map((idx) => (
            <motion.div
              key={idx}
              className="absolute"
              style={{
                left: cqw(0.76 + (idx % 2 ? 0.035 : -0.01) + idx * 0.008),
                top: cqw(0.275),
                width: cqw(0.04 + (idx % 3) * 0.008),
                height: cqw(0.04 + (idx % 3) * 0.008),
              }}
              initial={{ opacity: 0, y: 0, scale: 0.3 }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: cqw(-0.2 - idx * 0.03),
                x: cqw(idx % 2 ? 0.03 : -0.03),
                scale: 1,
                rotate: idx % 2 ? 12 : -12,
              }}
              transition={{ duration: 1.3, delay: 0.12 + idx * 0.12, ease: "easeOut" }}
            >
              <HeartDoodle className="h-full w-full" />
            </motion.div>
          ))}
        </motion.div>
      );

    case "ring":
      return (
        <motion.div
          key={key}
          className={`${baseCls} text-[var(--blue)]`}
          style={{ left: cqw(0.15), top: cqw(0.155), width: cqw(0.14), height: cqw(0.14) }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0, 1, 0.4, 1], scale: [0.6, 1, 1.08, 1] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <RingWavesDoodle className="h-full w-full" />
        </motion.div>
      );

    case "sparkle":
    case "check": {
      const pts =
        effect === "sparkle"
          ? [
              [0.17, 0.205, 0.04],
              [0.25, 0.165, 0.025],
              [0.82, 0.185, 0.04],
              [0.89, 0.245, 0.025],
            ]
          : [
              [0.86, 0.115, 0.035],
              [0.93, 0.185, 0.025],
              [0.24, 0.185, 0.03],
            ];
      return (
        <motion.div key={key} className={`${baseCls} inset-0`} exit={{ opacity: 0 }}>
          {pts.map(([lx, ty, sz], idx) => (
            <CoralStarDoodle
              key={idx}
              className="absolute"
              style={{ left: cqw(lx), top: cqw(ty), width: cqw(sz), height: cqw(sz) }}
              initial={{ opacity: 0, scale: 0, rotate: -40 }}
              animate={{ opacity: [0, 1, 1, 0], scale: [0, 1.15, 1, 0.6], rotate: 0 }}
              transition={{ duration: 1.1, delay: idx * 0.08, ease: "easeOut" }}
            />
          ))}
        </motion.div>
      );
    }

    case "plane":
      return (
        <motion.div
          key={key}
          className={`${baseCls} text-[var(--blue)]`}
          style={{ left: cqw(0.42), top: cqw(0.195), width: cqw(0.05), height: cqw(0.05) }}
          initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: [cqw(0), cqw(0.18), cqw(0.36), cqw(0.52)],
            y: [cqw(0), cqw(-0.1), cqw(-0.14), cqw(-0.2)],
            rotate: [0, -8, 4, 10],
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.25, ease: "easeInOut", delay: 0.1 }}
        >
          <PlaneIcon className="h-full w-full" />
        </motion.div>
      );

    case "stars":
      return (
        <motion.div key={key} className={`${baseCls} inset-0`} exit={{ opacity: 0 }}>
          {[0.08, 0.27, 0.5, 0.73, 0.92].map((lx, idx) => (
            <CoralStarDoodle
              key={idx}
              className="absolute"
              style={{
                left: cqw(lx - 0.015),
                top: cqw(STAGE_GEOMETRY.ratio - 0.03),
                width: cqw(0.03),
                height: cqw(0.03),
              }}
              initial={{ opacity: 0, scale: 0, y: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.2, 0.7],
                y: cqw(-0.08 - (idx % 2) * 0.05),
              }}
              transition={{ duration: 0.9, delay: idx * 0.05, ease: "easeOut" }}
            />
          ))}
        </motion.div>
      );

    default:
      return null;
  }
}

function MascotStage() {
  const { state, nonce, bubbleOverride } = useStage();
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const script = STAGE_SCRIPTS[state];
  const bubbleText = bubbleOverride ?? script.bubble;
  const showRioName = Boolean(bubbleText) && (script.speaker === "rio" || script.speaker === "both");
  const showNiaName = Boolean(bubbleText) && (script.speaker === "nia" || script.speaker === "both");

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 60, damping: 18 });
  const springY = useSpring(rawY, { stiffness: 60, damping: 18 });
  const parallaxX = useTransform(springX, (v) => v * 8);
  const parallaxY = useTransform(springY, (v) => v * 6);

  useEffect(() => {
    if (!fine || reduced) return;
    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [fine, reduced, rawX, rawY]);

  useEffect(() => {
    let preloaded = false;
    const events = ["pointerover", "pointerdown", "focusin", "scroll", "keydown"] as const;
    const cleanup = () => events.forEach((ev) => window.removeEventListener(ev, preloadAll));
    const preloadAll = () => {
      if (preloaded) return;
      preloaded = true;
      STAGE_STATES.forEach((st) => {
        (["rio", "nia"] as const).forEach((who) => {
          const img = new Image();
          img.decoding = "async";
          img.sizes = REACTION_SIZES;
          img.srcset = reactionSrcSet(who, st);
          img.src = reactionSrc(who, st);
        });
      });
      cleanup();
    };
    events.forEach((ev) => window.addEventListener(ev, preloadAll, { passive: true, once: true }));
    const navConn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
    const timer = navConn?.saveData ? undefined : window.setTimeout(preloadAll, 5000);
    return () => {
      cleanup();
      window.clearTimeout(timer);
    };
  }, []);

  const hideLabel = (hidden: boolean) => ({
    opacity: hidden ? 0 : 1,
    transition: { duration: 0.2 },
  });

  return (
    <div className="stage pointer-events-none relative z-[2] w-full" aria-hidden="true">
      <div className="relative w-full" style={{ aspectRatio: `1 / ${STAGE_GEOMETRY.ratio}` }}>
        <div className="stage-glow pointer-events-none absolute" />

        <motion.div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{ x: parallaxX, y: parallaxY }}
        >
          <motion.div
            className="name absolute"
            style={{ left: cqw(0.085), top: cqw(0.16) }}
            initial={{ opacity: 0, rotate: -8 }}
            animate={{ ...hideLabel(showRioName || state === "call" || state === "explore"), rotate: -8 }}
            transition={{ delay: 1.1 }}
          >
            Rio
            <CurvedArrowRightDoodle className="absolute text-[var(--blue)]" />
          </motion.div>

          <motion.div
            className="name name--nia absolute"
            style={{ left: cqw(0.85), top: cqw(0.075) }}
            initial={{ opacity: 0, rotate: 6 }}
            animate={{ ...hideLabel(showNiaName), rotate: 6 }}
            transition={{ delay: 1.2 }}
          >
            Nia
            <CurvedArrowLeftDoodle className="absolute text-[var(--blue)]" />
          </motion.div>

          <CoralStarDoodle
            className="absolute"
            style={{ left: cqw(0.485), top: cqw(0.145), width: cqw(0.032), height: cqw(0.032) }}
            initial={{ opacity: 0, scale: 0 }}
            animate={
              reduced
                ? { opacity: 1, scale: 1 }
                : { opacity: 1, scale: [1, 0.82, 1], rotate: [0, 45, 90] }
            }
            transition={
              reduced
                ? { delay: 1 }
                : {
                    opacity: { delay: 1 },
                    scale: { duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 1 },
                    rotate: { duration: 6.4, repeat: Infinity, ease: "easeInOut", delay: 1 },
                  }
            }
          />

          <motion.div
            className="absolute text-[var(--blue)]"
            style={{ left: cqw(0.865), top: cqw(0.16), width: cqw(0.05), height: cqw(0.05) }}
            initial={{ opacity: 0 }}
            animate={
              state === "hero"
                ? reduced
                  ? { opacity: 1 }
                  : { opacity: [0, 1, 1, 0.25, 1], rotate: [0, 0, -6, 0, 0] }
                : { opacity: 0 }
            }
            transition={
              state === "hero" && !reduced
                ? { duration: 3.6, repeat: Infinity, repeatDelay: 2.4, delay: 1.3 }
                : { duration: 0.2 }
            }
          >
            <BurstLinesDoodle className="h-full w-full" />
          </motion.div>
        </motion.div>

        <Character who="nia" state={state} entranceDelay={0.2} />
        <Character who="rio" state={state} entranceDelay={0.12} />

        <div className="pointer-events-none absolute inset-0 z-10">
          <AnimatePresence>
            {state !== "hero" && <StageEffect key={`${state}-${nonce}`} state={state} nonce={nonce} />}
          </AnimatePresence>
          <AnimatePresence mode="wait">
            {bubbleText && (
              <SpeechBubble key={`${state}-${bubbleText}`} text={bubbleText} speaker={script.speaker} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function PrimaryCTA() {
  const { state } = useStage();
  const hover = useTileInteraction("inquiry");
  const magnet = useMagneticPull(0.06, 6);
  const handleClick = useLinkAction({ id: "inquiry", state: "inquiry", href: CARD_CONFIG.inquiry });
  const active = state === "inquiry";
  const isExternal = /^https?:/.test(CARD_CONFIG.inquiry);

  return (
    <motion.div
      className="cta-wrap relative z-[1]"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.5, ease: EASE_OUT_EXPO }}
    >
      <motion.a
        href={CARD_CONFIG.inquiry || "#inquiry"}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="cta group"
        style={magnet.style}
        onPointerMove={magnet.onPointerMove}
        {...hover}
        onPointerLeave={(e) => {
          magnet.onPointerLeave();
          hover.onPointerLeave(e);
        }}
        onClick={handleClick}
        whileTap={{ scale: 0.975 }}
        transition={{ type: "spring", stiffness: 500, damping: 26 }}
        data-active={active || undefined}
      >
        <span className="cta__shine" aria-hidden="true" />
        <span className="cta__text">
          <span className="cta__label">Let’s Work Together</span>
          <span className="cta__sub">
            Tell us about your project.
            {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
          </span>
        </span>
        <span className="cta__arrow" aria-hidden="true">
          <motion.span
            className="block"
            animate={active ? { x: [0, 7, 3], y: [0, -7, -3] } : { x: 0, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          >
            <ArrowUpRightIcon className="h-full w-full" />
          </motion.span>
        </span>
      </motion.a>
    </motion.div>
  );
}

type TileId = "website" | "instagram" | "call" | "linkedin" | "email";

interface TileConfig {
  id: TileId;
  label: string;
  aria: string;
  state: StageState;
  href: string;
  sub?: string;
  copy?: { value: string; label: string };
}

const getInstagramHandle = (url: string): string | undefined => {
  const m = url.match(/instagram\.com\/([^/?#]+)/i);
  return m ? `@${m[1]}` : undefined;
};

const getCleanHost = (url: string): string | undefined => {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return undefined;
  }
};

function getQuickTiles(): TileConfig[] {
  const c = CARD_CONFIG;
  const tiles: TileConfig[] = [
    {
      id: "website",
      label: "Website",
      aria: "Explore our website",
      state: "explore",
      href: c.website,
      sub: c.website ? getCleanHost(c.website) : undefined,
    },
    {
      id: "instagram",
      label: "Instagram",
      aria: "Follow us on Instagram",
      state: "social",
      href: c.instagram,
      sub: getInstagramHandle(c.instagram),
    },
    {
      id: "call",
      label: "Call Us",
      aria: c.phone ? `Call us on ${formatIndianPhone(c.phone)}` : "Call us",
      state: "call",
      href: c.phone ? `tel:${c.phone.replace(/[^\d+]/g, "")}` : "",
      sub: c.phone ? formatIndianPhone(c.phone) : undefined,
      copy: c.phone ? { value: formatIndianPhone(c.phone), label: "phone number" } : undefined,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      aria: "Connect with us on LinkedIn",
      state: "like",
      href: c.linkedin,
    },
    {
      id: "email",
      label: "Email Us",
      aria: c.email ? `Email us at ${c.email}` : "Email us",
      state: "email",
      href: c.email ? `mailto:${c.email}` : "",
      sub: c.email || undefined,
      copy: c.email ? { value: c.email, label: "email address" } : undefined,
    },
  ];
  return c.showUnconfigured ? tiles : tiles.filter((t) => Boolean(t.href));
}

function TileIcon({ id, active }: { id: TileId; active: boolean }) {
  switch (id) {
    case "website":
      return (
        <motion.span
          className="tile__icon"
          animate={{ rotate: active ? 360 : 0 }}
          transition={{ duration: active ? 0.9 : 0, ease: [0.45, 0, 0.2, 1] }}
        >
          <GlobeIcon spin={active} className="h-full w-full" />
        </motion.span>
      );

    case "instagram":
      return (
        <span className="tile__icon">
          <motion.span
            className="block h-full w-full"
            animate={active ? { scale: [1, 1.14, 1] } : { scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            <InstagramIcon className="h-full w-full" />
          </motion.span>
          <AnimatePresence>
            {active && (
              <>
                <motion.span
                  key="flash"
                  className="absolute inset-[-30%] rounded-full bg-white"
                  initial={{ opacity: 0.9, scale: 0.4 }}
                  animate={{ opacity: 0, scale: 1.4 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                />
                {[0, 1].map((idx) => (
                  <motion.span
                    key={idx}
                    className="absolute h-[55%] w-[55%]"
                    style={{ left: idx ? "70%" : "-20%", top: "-10%" }}
                    initial={{ opacity: 0, y: 0, scale: 0.4 }}
                    animate={{ opacity: [0, 1, 0], y: -26 - idx * 8, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1, delay: idx * 0.15, ease: "easeOut" }}
                  >
                    <HeartDoodle className="h-full w-full" />
                  </motion.span>
                ))}
              </>
            )}
          </AnimatePresence>
        </span>
      );

    case "call":
      return (
        <span className="tile__icon">
          <motion.span
            className="block h-full w-full"
            animate={active ? { rotate: [0, -14, 12, -10, 8, -4, 0] } : { rotate: 0 }}
            transition={{ duration: 0.6 }}
          >
            <PhoneIcon className="h-full w-full" />
          </motion.span>
          <AnimatePresence>
            {active && (
              <motion.span
                className="absolute inset-[-34%]"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: [0, 1, 0.5, 1], scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
              >
                <RingWavesDoodle className="h-full w-full" />
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      );

    case "linkedin":
      return (
        <motion.span
          className="tile__icon"
          animate={active ? { y: [0, -5, 0], scale: [1, 1.08, 1] } : { y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <LinkedInIcon className="h-full w-full" />
        </motion.span>
      );

    case "email":
      return (
        <span className="tile__icon">
          <MailIcon open={active} className="h-full w-full" />
        </span>
      );
  }
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const { showToast, pulse } = useStage();

  const onCopy = async () => {
    const ok = await copyText(value);
    haptic(12);
    trackEvent("copy", { what: label });
    if (ok) {
      setCopied(true);
      pulse("success", { bubble: "Copied!", ms: 1600 });
      showToast(`Copied ${label}`, "success");
      window.setTimeout(() => setCopied(false), 1600);
    } else {
      showToast(`Couldn't copy — ${value}`, "info");
    }
  };

  return (
    <button
      type="button"
      className="tile__copy"
      aria-label={`Copy ${label}`}
      onClick={onCopy}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "y" : "n"}
          className="block h-[18px] w-[18px]"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.15 }}
        >
          {copied ? (
            <CheckIcon draw className="h-full w-full text-[var(--blue)]" />
          ) : (
            <CopyIcon className="h-full w-full" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function ConnectTile({ tile, index }: { tile: TileConfig; index: number }) {
  const { state } = useStage();
  const hover = useTileInteraction(tile.state);
  const magnet = useMagneticPull(0.12, 5);
  const handleClick = useLinkAction({
    id: tile.id,
    state: tile.state,
    href: tile.href,
    fallbackCopy: tile.copy?.value,
    fallbackLabel: tile.copy ? `No app found — copied ${tile.copy.label}` : undefined,
  });
  const isExternal = /^https?:/.test(tile.href);
  const active = state === tile.state;

  return (
    <motion.li
      className={`tile tile--${tile.id}${tile.copy ? " has-copy" : ""}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 + index * 0.06, duration: 0.45, ease: EASE_OUT_EXPO }}
    >
      <motion.a
        href={tile.href || `#${tile.id}`}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        aria-disabled={!tile.href || undefined}
        className="tile__link group"
        data-active={active || undefined}
        style={magnet.style}
        onPointerMove={magnet.onPointerMove}
        {...hover}
        onPointerLeave={(e) => {
          magnet.onPointerLeave();
          hover.onPointerLeave(e);
        }}
        onClick={handleClick}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 520, damping: 28 }}
      >
        <TileIcon id={tile.id} active={active} />
        <span className="tile__text">
          <span className="tile__label">
            {tile.label}
            <span className="sr-only">
              {" "}
              — {tile.aria}
              {isExternal ? " (opens in a new tab)" : ""}
              {tile.href ? "" : " (coming soon)"}
            </span>
          </span>
          {tile.sub && <span className="tile__sub">{tile.sub}</span>}
        </span>
        <span className="tile__arrow" aria-hidden="true">
          <ArrowUpRightIcon className="h-full w-full" />
        </span>
      </motion.a>
      {tile.copy && <CopyButton value={tile.copy.value} label={tile.copy.label} />}
    </motion.li>
  );
}

function QuickConnectRail() {
  const tiles = useMemo(() => getQuickTiles(), []);
  return (
    <nav aria-label="Quick connect" className="rail relative">
      <h2 className="sr-only">Quick connect</h2>
      <p className="rail__eyebrow" aria-hidden="true">
        or say hi here
        <CurvedArrowRightDoodle />
      </p>
      <ul className="qc">
        {tiles.map((tile, idx) => (
          <ConnectTile key={tile.id} tile={tile} index={idx} />
        ))}
      </ul>
    </nav>
  );
}

function ConnectFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const inView = useInView(footerRef, { amount: 0.6 });
  const reduced = useReducedMotion();

  const peekMotion = (delay: number) => ({
    initial: { y: "100%" },
    animate: { y: inView ? "0%" : "100%" },
    transition: reduced
      ? { duration: 0 }
      : { type: "spring" as const, stiffness: 170, damping: 20, delay },
  });

  return (
    <footer ref={footerRef} className="footer">
      <p className="footer__line">
        Good things start with a <span className="footer__hl">conversation.</span>
      </p>
      <p className="footer__small">
        © {new Date().getFullYear()} {CARD_CONFIG.brandName}
      </p>
      <div className="footer__peek" aria-hidden="true">
        <motion.img
          src={CARD_CONFIG.peek.rio}
          alt=""
          width={320}
          height={242}
          loading="lazy"
          decoding="async"
          className="footer__peek-img"
          {...peekMotion(0)}
        />
        <motion.span
          className="footer__bye"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={inView ? { opacity: 1, scale: 1, rotate: -4 } : { opacity: 0, scale: 0.6 }}
          transition={{ delay: 0.35, type: "spring", stiffness: 400, damping: 20 }}
        >
          See you soon!
        </motion.span>
        <motion.img
          src={CARD_CONFIG.peek.nia}
          alt=""
          width={320}
          height={242}
          loading="lazy"
          decoding="async"
          className="footer__peek-img"
          {...peekMotion(0.12)}
        />
      </div>
    </footer>
  );
}

function AnimatedVCardIcon() {
  return (
    <span className="relative block h-7 w-9" aria-hidden="true">
      <svg
        viewBox="0 0 36 28"
        className="absolute inset-0 h-full w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      >
        <rect x="14" y="3" width="20" height="23" rx="2.5" />
        <path d="M14 8h-2M14 14h-2M14 20h-2" strokeLinecap="round" />
      </svg>
      <motion.svg
        viewBox="0 0 16 11"
        className="absolute h-[11px] w-4"
        style={{ left: 17, top: 9 }}
        initial={{ x: -20, opacity: 0, rotate: -12 }}
        animate={{ x: 0, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 20, delay: 0.1 }}
      >
        <rect x="0.8" y="0.8" width="14.4" height="9.4" rx="1.5" fill="var(--coral)" />
        <circle cx="4.5" cy="5" r="1.6" fill="#fff" />
        <path d="M8 4h5M8 6.5h3.5" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
      </motion.svg>
    </span>
  );
}

function ToastHost() {
  const { toast } = useStage();
  return (
    <div className="toast-host" role="status" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="toast"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 520, damping: 32 }}
          >
            {toast.kind === "contact" ? (
              <AnimatedVCardIcon />
            ) : toast.kind === "success" ? (
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[var(--blue)]">
                <CheckIcon draw className="h-4 w-4" />
              </span>
            ) : null}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ConnectClient() {
  return (
    <div className="vc-root">
      <MotionConfig reducedMotion="user">
        <StageProvider>
          <a className="skip" href="#cta">
            Skip to contact options
          </a>
          <div className="page" id="top">
            <main className="card">
              <div className="card__dots" aria-hidden="true" />
              <CardHeader />
              <HeadlineSection />
              <section className="ledge" id="cta" aria-label="Work with us">
                <MascotStage />
                <PrimaryCTA />
              </section>
              <QuickConnectRail />
              <ConnectFooter />
            </main>
          </div>
          <ToastHost />
        </StageProvider>
      </MotionConfig>
    </div>
  );
}
