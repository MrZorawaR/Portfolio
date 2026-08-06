import { Cinzel, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import PageTransition from "@/components/PageTransition";
import StairEffects from "@/components/StairEffects";
import { Toaster } from "@/components/ui/toaster";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Nitish Chaudhary | Software Developer",
  description:
    "Portfolio of Nitish Chaudhary — Full-Stack Developer building high-performance web systems with precision and intent.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${cinzel.variable} ${montserrat.variable}`}>
        <Header />
        <StairEffects />
        <PageTransition>{children}</PageTransition>
        <Toaster />
      </body>
    </html>
  );
}

