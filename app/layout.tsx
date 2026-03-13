import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const bebas = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "QC Construction Products | Architectural Concrete Systems",
  description:
    "Explore QC Construction Products: integral colors, stains, dyes, overlayments, sealers, Renew by QC, technical resources, and regional contacts.",
  metadataBase: new URL("https://qcconprod.com"),
  openGraph: {
    title: "QC Construction Products",
    description:
      "Architectural concrete systems, color technology, sealers, overlays, and technical resources from QC Construction Products.",
    url: "/",
    siteName: "QC Construction Products",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "QC Construction Products",
    description:
      "Architectural concrete systems, color technology, sealers, overlays, and technical resources from QC Construction Products.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "QC Construction Products",
        url: "https://qcconprod.com",
        description:
          "Architectural concrete systems, color technology, overlayments, stains, dyes, sealers, and technical resources.",
      },
      {
        "@type": "WebSite",
        name: "QC Construction Products",
        url: "https://qcconprod.com",
      },
    ],
  };

  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${bebas.variable}`}>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
