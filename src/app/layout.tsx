import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Head from "next/head";
import { Toaster } from "sonner";

const inter = Inter({
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Talkfever Investor Platform",
  description: "Talkfever streamlines the investment journey, providing a transparent, systematic roadmap from initial interest to successful exit",
};

export default function OuterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <Head>
        <meta name="apple-mobile-web-app-title" content="Talkfever Invest" />
      </Head>
      <body className={`${inter.className} antialiased`}>
        {children}

        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
