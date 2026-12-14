import type { Metadata } from "next";
import ConnectClient from "./ConnectClient";

export const metadata: Metadata = {
  title: "MadSphere · Hey, you found us!",
  description:
    "We're MadSphere. Let's make something amazing together. Brand strategy, social media, creative production and websites. Say hi to Rio & Nia.",
  alternates: {
    canonical: "/connect",
  },
  openGraph: {
    title: "Hey, you found us! · MadSphere",
    description: "We're MadSphere. Let's make something amazing together.",
    url: "https://madsphere.in/connect",
    type: "website",
    images: [
      {
        url: "/connect/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rio and Nia from MadSphere waving hello",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hey, you found us! · MadSphere",
    description: "We're MadSphere. Let's make something amazing together.",
    images: ["/connect/og-image.jpg"],
  },
};

export default function ConnectPage() {
  return <ConnectClient />;
}
