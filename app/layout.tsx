import type { Metadata } from "next";
import { Geist, Geist_Mono, Ultra, Lora, Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ultra = Ultra({
  variable: "--font-ultra",
  subsets: ["latin"],
  weight: "400",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const aramisItalic = localFont({
  src: "../public/fonts/AramisItalic.ttf",
  variable: "--font-aramis-italic",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BoltShift - AI Text Humanizer | Bypass AI Detection",
    template: "%s | BoltShift",
  },
  description:
    "Transform AI-generated text into natural, human-like content that bypasses AI detection. Advanced humanization technology for essays, articles, and academic content.",
  keywords: [
    "AI text humanizer",
    "bypass AI detection",
    "humanize AI text",
    "AI content converter",
    "natural text generator",
    "academic writing tool",
    "essay humanizer",
    "AI detection bypass",
    "content humanization",
    "text transformation",
  ],
  authors: [{ name: "BoltShift Team" }],
  creator: "BoltShift",
  publisher: "BoltShift",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://boltshift.ai"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://boltshift.ai",
    title: "BoltShift - AI Text Humanizer | Bypass AI Detection",
    description:
      "Transform AI-generated text into natural, human-like content that bypasses AI detection. Advanced humanization technology for essays, articles, and academic content.",
    siteName: "BoltShift",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "BoltShift - AI Text Humanizer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BoltShift - AI Text Humanizer | Bypass AI Detection",
    description:
      "Transform AI-generated text into natural, human-like content that bypasses AI detection.",
    images: ["/og-image.png"],
    creator: "@boltshift",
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
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#155eef" },
    ],
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BoltShift",
    description:
      "Advanced AI text humanizer that transforms AI-generated content into natural, human-like text that bypasses AI detection systems.",
    url: "https://boltshift.ai",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Web Browser",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    creator: {
      "@type": "Organization",
      name: "BoltShift",
    },
    featureList: [
      "AI Detection Bypass",
      "Natural Text Transformation",
      "Academic Content Optimization",
      "Real-time Processing",
      "Multiple Language Support",
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <meta name="theme-color" content="#155eef" />
        <meta name="msapplication-TileColor" content="#155eef" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${ultra.variable} ${lora.variable} ${inter.variable} ${aramisItalic.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
