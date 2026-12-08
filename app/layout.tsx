import type { Metadata } from "next";
import localFont from "next/font/local";
import RevealObserver from "@/components/RevealObserver";
import "./globals.css";

// Latin characters only (including Spanish accents), which keeps the file under 60 KB
const onest = localFont({
  src: "./onest-latin.woff2",
  weight: "100 900",
  variable: "--font-onest",
});

export const metadata: Metadata = {
  title: "HOPE at Brown",
  description: "Housing Opportunities for People Everywhere (HOPE) is a student-run organization at Brown University working to fight for housing justice in Providence and Rhode Island.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${onest.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}