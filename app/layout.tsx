import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/app/globals.css";

import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NotebookPro - Premium Notebooks for Every Purpose",
  description:
    "Discover our curated collection of high-quality notebooks designed for professionals, students, and creatives.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`min-h-screen flex flex-col bg-background text-foreground antialiased ${inter.className}`}
      >
        {/* Main content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
