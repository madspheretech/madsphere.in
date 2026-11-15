import type { Metadata } from "next";
import WorksClient from "./WorksClient";

export const metadata: Metadata = {
  title: "Our Works | Interactive Creative Portfolio | MadSphere",
  description: "Explore the MadSphere interactive portfolio and creative archive. Browse client case studies, brand identity systems, video campaigns, and custom Next.js web experiences by the best creative studio in Jodhpur & Mumbai.",
  keywords: [
    "best agency in jodhpur",
    "best agency in mumbai",
    "best branding agency in jodhpur",
    "best web design agency in jodhpur",
    "best branding agency in mumbai",
    "best web design agency in mumbai",
    "madsphere portfolio",
    "madsphere works",
    "madsphere",
    "medsphere",
    "madspere",
    "creative design showcase jodhpur",
    "interactive web development mumbai"
  ],
  alternates: {
    canonical: "/works",
  },
  openGraph: {
    title: "Our Works | Interactive Creative Portfolio | MadSphere",
    description: "Explore the MadSphere interactive portfolio and creative archive. Browse client case studies, brand identity systems, video campaigns, and custom Next.js web experiences by the best creative studio in Jodhpur & Mumbai.",
    url: "https://madsphere.in/works",
    type: "website",
  },
};

export default function WorksPage() {
  return <WorksClient />;
}

