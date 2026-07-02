import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";
import { faqs } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Services | Branding, Web Design & Digital Marketing | MadSphere",
  description: "Discover premium creative services by MadSphere, the best agency in Jodhpur & Mumbai. High-converting Next.js web design, brand strategy, content creation, and paid performance marketing.",
  keywords: [
    "best agency in jodhpur",
    "best agency in mumbai",
    "best branding agency in jodhpur",
    "best web design agency in jodhpur",
    "best branding agency in mumbai",
    "best web design agency in mumbai",
    "madsphere services",
    "madsphere",
    "medsphere",
    "madspere",
    "nextjs developer jodhpur",
    "brand strategy agency mumbai"
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Our Services | Branding, Web Design & Digital Marketing | MadSphere",
    description: "Discover premium creative services by MadSphere, the best agency in Jodhpur & Mumbai. High-converting Next.js web design, brand strategy, content creation, and paid performance marketing.",
    url: "https://madsphere.in/services",
    type: "website",
  },
};

export default function ServicesPage() {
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
      <ServicesClient />
    </>
  );
}
