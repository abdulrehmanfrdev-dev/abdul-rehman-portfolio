import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdul Rehman | Shopify & Front-End Developer",
  description:
    "I develop responsive Shopify stores from Figma designs using Liquid, HTML, CSS, and JavaScript. React.js developer specializing in clean, professional websites.",
  keywords: [
    "Shopify Developer",
    "Figma to Shopify",
    "Front-End Developer",
    "React Developer",
    "Liquid Developer",
    "Shopify Theme Developer",
    "Web Developer",
    "Freelance Developer",
  ],
  authors: [{ name: "Abdul Rehman" }],
  creator: "Abdul Rehman",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://abdulrehman.dev",
    title: "Abdul Rehman | Shopify & Front-End Developer",
    description:
      "I develop responsive Shopify stores from Figma designs. Specializing in Liquid, React.js, and modern front-end development.",
    siteName: "Abdul Rehman Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Rehman | Shopify & Front-End Developer",
    description:
      "I develop responsive Shopify stores from Figma designs. Specializing in Liquid, React.js, and modern front-end development.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0f1a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
