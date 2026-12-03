import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Armadio DiBellezza | Beauty, Hair & Fashion",
  description:
    "Discover beautiful human hair wigs, hair blends, ladies' tops and accessories at Armadio DiBellezza in Accra, Ghana.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
