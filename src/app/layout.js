import "./globals.css";
import { Inter, Anton } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

export const metadata = {
  title: "KRNL Official",
  description: "Modern Luxury Streetwear",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body
        className={`${inter.variable} ${anton.variable} bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
