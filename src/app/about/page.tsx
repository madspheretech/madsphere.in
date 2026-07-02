import type { Metadata } from "next";
import AboutClient from "./AboutClient";
import { faqs } from "@/data/site";

export const metadata: Metadata = {
  title: "Who We Are | Branding & Creative Studio | MadSphere",
  description: "Learn about MadSphere, the best creative branding & design agency in Mumbai and Jodhpur, building custom Next.js websites and premium brand identity systems.",
  keywords: [
    "best branding agency in jodhpur",
    "best branding agency in mumbai",
    "best design agency in jodhpur",
    "best design agency in mumbai",
    "best creative agency in jodhpur",
    "best creative agency in mumbai",
    "madsphere about us",
    "madsphere",
    "medsphere",
    "madspere",
    "design studio jodhpur",
    "branding studio mumbai"
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "Who We Are | Branding & Creative Studio | MadSphere",
    description: "Learn about MadSphere, the best creative branding & design agency in Mumbai and Jodhpur, building custom Next.js websites and premium brand identity systems.",
    url: "https://madsphere.in/about",
    type: "website",
  },
};

export default function AboutPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <AboutClient />
    </>
  );
}
