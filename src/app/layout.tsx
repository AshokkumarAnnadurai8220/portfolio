import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/nav/Navbar";

export const metadata: Metadata = {
  title: "Portfolio | AI & Software Engineer",
  description: "Portfolio featuring production engineering, AI architecture, and project case studies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-background text-foreground min-h-screen">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
