import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Leverage Strategies | Systems to Scale You",
  description: "Build a personalized AI system that actually knows you. Not generic advice. A life operating system trained on your goals, patterns, and how you think.",
  keywords: ["AI coaching", "ADHD productivity", "personal AI", "life operating system", "executive function", "productivity system"],
  authors: [{ name: "Dan Albasry" }],
  openGraph: {
    title: "Leverage Strategies | Systems to Scale You",
    description: "Build a personalized AI system that actually knows you. Not generic advice. A life operating system trained on your goals, patterns, and how you think.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leverage Strategies | Systems to Scale You",
    description: "Build a personalized AI system that actually knows you.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`}>
      <body className="antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
