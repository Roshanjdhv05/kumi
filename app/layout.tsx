import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "KUMI – Your Desktop. Your Space.", template: "%s | KUMI" },
  description: "KUMI organizes and personalizes your Windows desktop with floating groups, local search and quick access, without moving your files.",
  alternates: { canonical: "/" },
  openGraph: { title: "KUMI – Your Desktop. Your Space.", description: "A calmer, more personal Windows desktop. Local-first, no account.", type: "website", images: ["/shot-search.png"] },
  twitter: { card: "summary_large_image", images: ["/shot-search.png"] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} /></head>
    <body><a className="skip" href="#main">Skip to content</a>{children}</body></html>);
}
