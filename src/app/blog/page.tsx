import type { Metadata } from "next";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Journal & Insights | MadSphere | Mumbai & Jodhpur",
  description: "Read our articles, design journals, branding strategies, and technology trends by the best creative studio in Jodhpur & Mumbai.",
  keywords: [
    "best agency in jodhpur",
    "best agency in mumbai",
    "best branding agency in jodhpur",
    "best web design agency in jodhpur",
    "best branding agency in mumbai",
    "best web design agency in mumbai",
    "madsphere journal",
    "madsphere blog",
    "madsphere",
    "medsphere",
    "madspere",
    "design insights jodhpur",
    "branding tips mumbai"
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Journal & Insights | MadSphere | Mumbai & Jodhpur",
    description: "Read our articles, design journals, branding strategies, and technology trends by the best creative studio in Jodhpur & Mumbai.",
    url: "https://madsphere.in/blog",
    type: "website",
  },
};

export default function BlogPage() {
  return <BlogClient />;
}
