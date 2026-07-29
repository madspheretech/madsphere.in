import type { Metadata } from "next";
import MadologyClient from "@/app/madology/MadologyClient";

export const metadata: Metadata = {
  title: "MADology | MadSphere Mascot Campaign",
  description: "Download the official MadSphere mascot image for the MADology campaign.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function MadologyPage() {
  return <MadologyClient />;
}
