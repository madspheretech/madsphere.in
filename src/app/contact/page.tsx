import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { faqs } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us | Get a Creative Quote | MadSphere",
  description: "Get in touch with MadSphere in Mumbai & Jodhpur. Send us a message, submit your project details, request a quote, or email us at hello@madsphere.in.",
  keywords: [
    "best agency in jodhpur",
    "best agency in mumbai",
    "best branding agency in jodhpur",
    "best web design agency in jodhpur",
    "best branding agency in mumbai",
    "best web design agency in mumbai",
    "madsphere contact",
    "madsphere email",
    "madsphere",
    "medsphere",
    "madspere",
    "contact branding studio mumbai",
    "web design contact jodhpur"
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | Get a Creative Quote | MadSphere",
    description: "Get in touch with MadSphere in Mumbai & Jodhpur. Send us a message, submit your project details, request a quote, or email us at hello@madsphere.in.",
    url: "https://madsphere.in/contact",
    type: "website",
  },
};

export default function ContactPage() {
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
      <ContactClient />
    </>
  );
}
