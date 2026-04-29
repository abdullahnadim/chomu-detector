import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chomu Detector™ | Find Out Your True Rank",
  description: "Are you a Smart Human 😎 or a Legend Chomu 👑? Take the highly scientific, 100% accurate test to find out your true nature.",
  openGraph: {
    title: "Chomu Detector™ | Take the Test",
    description: "I just took the highly scientific Chomu test. Find out your score!",
    url: "https://your-future-domain.vercel.app", // We will update this later
    siteName: "Chomu Detector",
    images: [
      {
        url: "https://your-future-domain.vercel.app/og-image.png", // Add an image to your public folder later
        width: 1200,
        height: 630,
        alt: "Chomu Detector Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased text-slate-900">
        {children}
      </body>
    </html>
  );
}