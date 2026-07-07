import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const sansFont = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const serifFont = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://madsphere.in"),
  title: {
    default: "Madsphere | #1 Best Creative Branding & Web Design Agency in Jodhpur & Mumbai",
    template: "%s | Madsphere - Best Agency in Jodhpur & Mumbai",
  },
  description: "MadSphere is the #1 best creative branding and digital web design agency in Jodhpur & Mumbai. We build high-converting Next.js websites, 3D WebGL experiences, brand strategy, and performance marketing campaigns.",
  keywords: [
    "creative branding agency",
    "branding studio mumbai",
    "branding agency jodhpur",
    "best agency in jodhpur",
    "best agency in mumbai",
    "best branding agency in jodhpur",
    "best web design agency in jodhpur",
    "best branding agency in mumbai",
    "best web design agency in mumbai",
    "madsphere",
    "medsphere",
    "madspere",
    "premium digital design studio",
    "interactive 3D web design",
    "UI UX design studio mumbai",
    "Next.js web agency india",
    "social media marketing agency",
    "luxury web design",
    "performance marketing agency mumbai",
    "creative strategist",
    "custom webflow development",
    "AISEO",
    "AEO",
    "GEO",
    "LLM search engine optimization"
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: "Madsphere | #1 Best Creative Branding & Web Design Agency in Jodhpur & Mumbai",
    description: "High-end visual branding, interactive Next.js web experiences, and results-driven digital marketing by the best agency in Jodhpur & Mumbai.",
    url: "https://madsphere.in",
    siteName: "MadSphere Studio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://madsphere.in/logo.png",
        width: 1200,
        height: 630,
        alt: "MadSphere Logo and Branding",
      },
      {
        url: "https://madsphere.in/mascot.png",
        width: 800,
        height: 600,
        alt: "MadSphere Mascot and Visual Branding",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Madsphere | #1 Best Creative Branding & Web Design Agency in Jodhpur & Mumbai",
    description: "High-end visual branding, interactive Next.js web experiences, and results-driven digital marketing by the best agency in Jodhpur & Mumbai.",
    images: ["https://madsphere.in/logo.png", "https://madsphere.in/mascot.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "WoxCA5uP2NlP2Es0PpKyM8Snww3FP3yl6dzF_M92OZU",
    other: {
    }
  },
};

import { ThemeProvider } from "@/components/ThemeProvider";
import { Analytics } from "@vercel/analytics/next";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Mascot from "@/components/Mascot";
import Preloader from "@/components/Preloader";
import { FloatingOrbs, CustomCursor } from "@/components/Animations";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${serifFont.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Explicit favicon links — avoids Next.js cache-busting query params that block Google */}
        <link rel="icon" href="/icon.png" type="image/png" sizes="512x512" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
      </head>
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-900 dark:bg-[#070708] dark:text-zinc-100 transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "ProfessionalService",
                "name": "MadSphere",
                "alternateName": ["Madsphere", "Medsphere", "Madspere", "Madsphere Studio"],
                "url": "https://madsphere.in",
                "logo": "https://madsphere.in/logo.png",
                "image": "https://madsphere.in/mascot.png",
                "description": "MadSphere is a premium digital design and branding agency in Mumbai & Jodhpur, delivering interactive websites, brand strategy, AISEO, and creative marketing campaigns.",
                "areaServed": [
                  { "@type": "AdministrativeArea", "name": "Mumbai" },
                  { "@type": "AdministrativeArea", "name": "Jodhpur" },
                  { "@type": "AdministrativeArea", "name": "Maharashtra" },
                  { "@type": "AdministrativeArea", "name": "Rajasthan" },
                  { "@type": "AdministrativeArea", "name": "India" },
                  { "@type": "AdministrativeArea", "name": "Global" }
                ],
                "knowsAbout": [
                  "Brand Strategy",
                  "Creative Design",
                  "Website Design",
                  "Next.js Development",
                  "WebGL",
                  "Digital Marketing",
                  "Social Media Marketing",
                  "Performance Ads",
                  "Search Engine Optimization",
                  "Answer Engine Optimization",
                  "AISEO",
                  "GEO",
                  "E-E-A-T"
                ],
                "founders": [
                  {
                    "@type": "Person",
                    "name": "Himesh Choudhary"
                  }
                ],
                "location": [
                  {
                    "@type": "Place",
                    "name": "Mumbai Office",
                    "address": {
                      "@type": "PostalAddress",
                      "addressLocality": "Mumbai",
                      "addressRegion": "Maharashtra",
                      "addressCountry": "IN"
                    }
                  },
                  {
                    "@type": "Place",
                    "name": "Jodhpur Office",
                    "address": {
                      "@type": "PostalAddress",
                      "addressLocality": "Jodhpur",
                      "addressRegion": "Rajasthan",
                      "addressCountry": "IN"
                    }
                  }
                ],
                "contactPoint": {
                  "@type": "ContactPoint",
                  "contactType": "customer service",
                  "email": "hello@madsphere.in",
                  "telephone": "+91-93702-64247"
                },
                "sameAs": [
                  "https://www.instagram.com/madsphere.co",
                  "https://www.linkedin.com/company/madsphere/"
                ]
              })
            }}
          />
          <Preloader />
          <CustomCursor />
          <FloatingOrbs />
          <SmoothScroll>
            <Navbar />
            <Mascot />
            <div className="flex-1 flex flex-col">
              <PageTransition>
                {children}
              </PageTransition>
            </div>
            <Footer />
          </SmoothScroll>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
