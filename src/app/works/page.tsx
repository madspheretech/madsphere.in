import type { Metadata } from "next";
import { redirect } from "next/navigation";
import WorksClient from "./WorksClient";

export const metadata: Metadata = {
  title: "Our Works | Interactive 3D Portfolio | MadSphere",
  description: "Explore the MadSphere interactive WebGL 3D design portfolio. Browse our case studies, custom Next.js websites, and branding projects by the best creative studio in Jodhpur & Mumbai.",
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
    "3d web development mumbai"
  ],
  alternates: {
    canonical: "/works",
  },
  openGraph: {
    title: "Our Works | Interactive 3D Portfolio | MadSphere",
    description: "Explore the MadSphere interactive WebGL 3D design portfolio. Browse our case studies, custom Next.js websites, and branding projects by the best creative studio in Jodhpur & Mumbai.",
    url: "https://madsphere.in/works",
    type: "website",
  },
};

export default function WorksPage() {
  redirect("/");
  return <WorksClient />;
}

