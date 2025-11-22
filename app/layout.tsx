import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Printable Wall Art Niche Finder - Deep Research & Sales Intelligence",
  description: "Discover high-converting printable wall art niches across digital platforms using deep research and market analysis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
