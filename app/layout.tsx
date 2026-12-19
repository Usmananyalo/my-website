import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { pageDescriptions, siteName, siteUrl } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: `%s | ${siteName}`,
    default: siteName,
  },
  description: pageDescriptions.home,
};

/**
 * Runs before the first paint: applies the visitor's saved theme, so a dark
 * page never flashes light. Light is the default. See components/ThemeToggle.tsx.
 */
const themeScript = `(function(){try{if(localStorage.getItem("theme")==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The theme script may change data-theme before React hydrates.
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${geistSans.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <Header />
        {/* Each page lays out its own full-width sections. */}
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
