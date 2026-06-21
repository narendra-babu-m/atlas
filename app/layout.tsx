import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Atlas — a graph of careers, anchored in foundations",
  description:
    "Atlas shows every career as a node in a graph, every skill as a foundation that unlocks many of them, and every edge as the exact gap between where you stand and where you want to go.",
  metadataBase: new URL("https://openatlas.vercel.app"),
  openGraph: {
    title: "Atlas — a graph of careers",
    description:
      "Every career as a node. Every foundation as a shared root. Every edge as the truth of the gap.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-atlas-ink text-atlas-text antialiased">{children}</body>
    </html>
  );
}
