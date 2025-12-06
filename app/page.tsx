import { Metadata } from "next";
import Navbar from "@/app/components/Navbar";
import HeroSection from "@/app/components/HeroSection";

export const metadata: Metadata = {
  title: "BoltShift - AI Text Humanizer | Bypass AI Detection Instantly",
  description:
    "Transform AI-generated text into natural, human-like content with BoltShift's advanced humanization technology. Bypass AI detection systems with 95% accuracy for essays, articles, and academic content.",
  keywords: [
    "AI text humanizer",
    "bypass AI detection",
    "humanize ChatGPT text",
    "AI content converter",
    "natural text generator",
    "academic writing tool",
    "essay humanizer",
    "GPT text humanizer",
    "AI detection bypass tool",
    "content humanization software",
  ],
  openGraph: {
    title: "BoltShift - AI Text Humanizer | Bypass AI Detection Instantly",
    description:
      "Transform AI-generated text into natural, human-like content with 95% accuracy. Advanced humanization for essays, articles, and academic content.",
    url: "https://boltshift.ai",
    type: "website",
    images: [
      {
        url: "/og-home.png",
        width: 1200,
        height: 630,
        alt: "BoltShift AI Text Humanizer - Transform AI text to human-like content",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BoltShift - AI Text Humanizer | Bypass AI Detection",
    description:
      "Transform AI-generated text into natural, human-like content with 95% accuracy.",
    images: ["/og-home.png"],
  },
  alternates: {
    canonical: "https://boltshift.ai",
  },
};

/**
 * Main home page component for the AI Text Humanizer app
 * Combines the navigation and hero section components
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
    </>
  );
}
