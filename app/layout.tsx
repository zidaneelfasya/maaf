import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import AudioPlayer from "@/components/AudioPlayer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "900"],
});

export const metadata: Metadata = {
  title: "Flower Animation",
  description: "A special gift for you",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <AudioPlayer />
        {children}
      </body>
    </html>
  );
}
