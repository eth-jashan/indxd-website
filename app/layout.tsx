import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "indxd - Get indexed at scale",
  description:
    "AI-powered programmatic SEO. Upload your context, discover keywords, generate hundreds of pages that rank. No slop, no shortcuts.",
  keywords: [
    "SEO",
    "programmatic SEO",
    "AI content",
    "content generation",
    "keyword research",
  ],
  authors: [{ name: "indxd" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://indxd.io",
    siteName: "indxd",
    title: "indxd - Get indexed at scale",
    description:
      "AI-powered programmatic SEO. Upload your context, discover keywords, generate hundreds of pages that rank.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "indxd - Get indexed at scale",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "indxd - Get indexed at scale",
    description:
      "AI-powered programmatic SEO. Upload your context, discover keywords, generate hundreds of pages that rank.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
