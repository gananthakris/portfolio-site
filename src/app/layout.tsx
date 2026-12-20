import type { Metadata } from "next";
import { Schibsted_Grotesk, Kalam } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Analytics } from "@vercel/analytics/react";

const sans = Schibsted_Grotesk({ variable: "--font-sans", subsets: ["latin"] });
const pen = Kalam({ variable: "--font-pen", subsets: ["latin"], weight: ["400", "700"] });

const description =
  "AI and automation engineer. Five years of automations that saved $300K+ a year, now building LLM agents companies can trust. Paste a job description to see the fit.";

export const metadata: Metadata = {
  metadataBase: new URL("https://gokulai.dev"),
  title: "Gokulkrishna A, AI and automation engineer",
  description,
  authors: [{ name: "Gokulkrishna A" }],
  keywords: ["Gokulkrishna A", "AI engineer", "forward deployed engineer", "automation engineer", "LLM agents", "RevOps"],
  openGraph: {
    title: "Gokulkrishna A, AI and automation engineer",
    description,
    type: "website",
    url: "https://gokulai.dev",
  },
  twitter: { card: "summary", title: "Gokulkrishna A, AI and automation engineer", description },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${pen.variable}`}>
        <Script
          data-goatcounter="https://agokulakrishna.goatcounter.com/count"
          src="//gc.zgo.at/count.js"
          strategy="afterInteractive"
        />
        <Script id="messagematch-config" strategy="afterInteractive">
          {`window._evolveConfig = {
            widgetId: "97e1d818-ec12-4b86-a385-a459da3fb00e",
            apiKey: "f4d317cb-89d6-45dd-bdcc-f3a5c638dd02"
          };`}
        </Script>
        <Script src="https://cdn.messagematch.ai/widget.main.js" strategy="afterInteractive" />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
