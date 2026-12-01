import type { Metadata } from "next";
import "./globals.css";
import "./hero.css";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Megapower Solar Campaign | Creative Portfolio",
  description:
    "A video-first solar energy campaign showcasing creative direction, video production, content strategy and renewable energy storytelling.",
  icons: {
    icon: "/images/eric-profile.jpg",
    shortcut: "/images/eric-profile.jpg",
    apple: "/images/eric-profile.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}