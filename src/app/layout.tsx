import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Dubbing & Subtitling Workflow",
  description: "Plan dubbing and subtitle localization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
