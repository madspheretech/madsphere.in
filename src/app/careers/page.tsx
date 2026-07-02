import type { Metadata } from "next";
import CareersClient from "./CareersClient";

export const metadata: Metadata = {
  title: "Career Inquiries | Join the MadSphere Team | Mumbai & Jodhpur",
  description: "Join the MadSphere team as a Creative Strategist, UI/UX Designer, or Fullstack Next.js Developer in Mumbai or Jodhpur. See our open positions and apply today.",
  keywords: [
    "best agency in jodhpur",
    "best agency in mumbai",
    "best branding agency in jodhpur",
    "best web design agency in jodhpur",
    "best branding agency in mumbai",
    "best web design agency in mumbai",
    "madsphere careers",
    "madsphere",
    "medsphere",
    "madspere",
    "creative jobs jodhpur",
    "design studio jobs mumbai"
  ],
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    title: "Career Inquiries | Join the MadSphere Team | MadSphere",
    description: "Join the MadSphere team as a Creative Strategist, UI/UX Designer, or Fullstack Next.js Developer in Mumbai or Jodhpur. See our open positions and apply today.",
    url: "https://madsphere.in/careers",
    type: "website",
  },
};

export default function CareersPage() {
  return <CareersClient />;
}
