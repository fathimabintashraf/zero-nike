import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Nike Pegasus 43" };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
