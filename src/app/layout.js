import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Karim Ullah | Full-Stack Developer",
  description:
    "Full-Stack Developer portfolio for Karim Ullah, focused on React, Next.js, TypeScript, Node.js, Express, and MongoDB.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.className} h-full antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground">
        <Navbar />

        <main>{children}</main>

        <footer>
          <Footer />
        </footer>
      </body>
    </html>
  );
}
