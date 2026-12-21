import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Oswald } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["cyrillic", "latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["cyrillic", "latin"],
  variable: "--font-body",
});

const cormorant = Cormorant_Garamond({
  subsets: ["cyrillic", "latin"],
  variable: "--font-script",
  weight: ["500", "600", "700"],
  style: ["italic", "normal"],
});

export const metadata: Metadata = {
  title: "5 экспертов. 1 бизнес. Твой. — Минск, 16 января 2027",
  description:
    "Офлайн бизнес-разборы в Минске: маркетинг, продажи, финансы, право и ИИ. Три комплексных разбора в подарок и билет зрителя за 55 BYN.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${oswald.variable} ${manrope.variable} ${cormorant.variable}`}>
        {children}
      </body>
    </html>
  );
}
