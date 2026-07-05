import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ThreadCraft Studio | Premium T-Shirt Embroidery Visualizer",
  description: "Upload your logo or SVG and preview real-time embroidery stitch textures on premium apparel. Adjust placement, zoom, and request quotes instantly.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body cz-shortcut-listen="true" className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
