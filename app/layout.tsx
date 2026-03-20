import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mrkfoods.in"),
  title: "Imported Gourmet Food Supplier in India for HORECA | MRK Foods",
  description:
    "MRK Foods is an imported gourmet food supplier in India for hotels, restaurants, cafes and HORECA businesses. Explore premium oils, sauces, pasta, truffle products and specialty ingredients.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    title: "Imported Gourmet Food Supplier in India for HORECA | MRK Foods",
    description:
      "Premium imported ingredients for hotels, restaurants, cafes and HORECA businesses across India.",
    type: "website",
    url: "https://www.mrkfoods.in/",
    siteName: "MRK Foods",
  },
  twitter: {
    card: "summary_large_image",
    title: "Imported Gourmet Food Supplier in India for HORECA | MRK Foods",
    description:
      "Premium imported ingredients for hotels, restaurants, cafes and HORECA businesses across India.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
