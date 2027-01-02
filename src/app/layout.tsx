import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// import RouteTracker from "./RouteTracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://devmash.vercel.app"),
  title: "DevMash",
  description: "Developer Explorer Hub",
  openGraph: { 
    title: "DevMash",
    description: "Developer Explorer Hub",
    url: "https://devmash.vercel.app",
    images: [{ url: '/devmash.png', width: 1200, height: 630, alt: 'DevMash Logo' }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/devmash.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* <RouteTracker /> */}
        {children}
      </body>
    </html>
  );
}
