import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IdeaNow! — YouTube Idea Generator",
  description:
    "Generate 10 structured, production-ready YouTube video ideas in seconds. Powered by AI.",
  openGraph: {
    title: "IdeaNow! — YouTube Idea Generator",
    description: "Generate 10 structured YouTube ideas instantly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
