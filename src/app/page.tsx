import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: {
    absolute: "Madsphere | #1 Best Creative Branding & Web Design Agency in Jodhpur & Mumbai",
  },
  description: "High-end visual branding, interactive Next.js web experiences, and results-driven digital marketing by the best agency in Jodhpur & Mumbai.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Madsphere | #1 Best Creative Branding & Web Design Agency in Jodhpur & Mumbai",
    description: "High-end visual branding, interactive Next.js web experiences, and results-driven digital marketing by the best agency in Jodhpur & Mumbai.",
    url: "https://madsphere.in",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Madsphere | #1 Best Creative Branding & Web Design Agency in Jodhpur & Mumbai",
    description: "High-end visual branding, interactive Next.js web experiences, and results-driven digital marketing by the best agency in Jodhpur & Mumbai.",
  },
};

export default function Home() {
  return <HomeClient />;
}