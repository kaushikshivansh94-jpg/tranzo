import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsapp";
import WelcomeScreen from "./components/WelcomeScreen";

// Poppins covers Latin and Devanagari, so English and Hindi text share one typeface.
const poppins = Poppins({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata = {
  title: "Tranzo Global Logistics | Road, Warehousing & Freight across India",
  description:
    "Tranzo Global Logistics: road and multimodal transport, warehousing, 3PL/4PL, project cargo, port and freight services across India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={poppins.variable}>
      <body>
        <Navbar />
        {children}
        <FloatingWhatsApp />
        <WelcomeScreen />
        <Footer />
      </body>
    </html>
  );
}
