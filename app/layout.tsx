import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site-data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE.name} | ${SITE.designation} · ${SITE.subtitle}`,
  description:
    "Portfolio of Asgor Faiyaz, a TypeScript Full Stack Developer building MERN and PERN applications with clean architecture, secure payments, and end-to-end type safety.",
  openGraph: {
    title: `${SITE.name} | ${SITE.designation}`,
    description:
      "Full stack developer portfolio: projects, field notes, interactive workshop, video resume, and contact.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-foreground/15 selection:text-foreground">
        {children}
      </body>
    </html>
  );
}
