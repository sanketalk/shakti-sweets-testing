import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shakti Sweets - Premium Authentic Bengali Sweets & Fast Food in Midnapore",
  description: "Located at Bhim Chawk, Jagannath Mandir Road, Midnapore, West Bengal, Shakti Sweets crafts authentic Bengali sweets, traditional mithai, and delicious Indian street food. Taste our signature spongy Rasgullas, Sandesh, and crispy Masala Dosas.",
  keywords: ["Shakti Sweets", "Midnapore sweets", "Medinipur sweets", "Bengali sweets Midnapore", "Indian Fast Food", "Dosa Midnapore", "Rasgulla", "Mithai shop Medinipur"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${outfit.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#FCFBF7] text-[#2C2520] font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

