import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Probably Something — Brand, Content, and Product Systems",
  description: "A multidisciplinary agency building brand systems, content engines, and useful digital products.",
  openGraph: { images: ["/og.png"] }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
