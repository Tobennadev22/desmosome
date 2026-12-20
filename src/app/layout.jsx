import { Cormorant_Garamond, Lato } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import PageTransition from "@/components/layout/PageTransition";
import RevealOnScroll from "@/components/layout/RevealOnScroll";
import ScrollProgress from "@/components/layout/ScrollProgress";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
});

export const metadata = {
  metadataBase: new URL("https://desmosomeresearch.com"),
  title: {
    default: "Desmosome | Health Technology & Research",
    template: "%s | Desmosome",
  },
  description:
    "Desmosome is a health technology and research studio delivering applied research, publishing, analysis and institutional evidence.",
};

export const viewport = {
  viewportFit: "cover",
  themeColor: "#0a0a0b",
};

// Rebuild static pages daily so the footer year stays current.
export const revalidate = 86400;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${lato.variable}`}
      data-scroll-behavior="smooth"
    >
      <body id="top">
        <ScrollProgress />
        <RevealOnScroll />
        <Header />
        <main>
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
