import localFont from "next/font/local";
import { studio } from "@/config";
import "./globals.css";

const display = localFont({
  src: [
    { path: "./fonts/newsreader.ttf", style: "normal", weight: "400" },
    { path: "./fonts/newsreader-italic.ttf", style: "italic", weight: "400" },
  ],
  variable: "--display-font",
});

const sans = localFont({
  src: "./fonts/dm-sans.woff2",
  weight: "100 1000",
  variable: "--body-font",
});

export const metadata = {
  title: studio.name + " — Independent design concept",
  description: studio.hero.description + " " + studio.disclaimer,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={display.variable + " " + sans.variable}>
      <body>{children}</body>
    </html>
  );
}
