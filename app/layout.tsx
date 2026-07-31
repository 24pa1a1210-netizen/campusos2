import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/common/Providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CampusOS AI | The AI Operating System for Educational Institutions",
  description:
    "Startup-grade AI operating system for universities & colleges. Next-gen computer vision attendance, smart classroom telemetry, campus security matrix, and institutional analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased" suppressHydrationWarning>
      <body className={`${inter.className} min-h-full bg-[#030712] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
