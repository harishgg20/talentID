import type { Metadata } from "next";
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


export const metadata: Metadata = {
  title: "TalentID - Launch Your Career",
  description: "The ultimate platform for freshers to find jobs, track applications, and master DSA.",
  openGraph: {
    title: "TalentID - Launch Your Career",
    description: "Find freshers jobs, internships, and prepare for interviews with TalentID.",
    url: "https://talentid.com",
    siteName: "TalentID",
    images: [
      {
        url: "/og-image.jpg", // Ensure you have an image or use a placeholder
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

import NextTopLoader from 'nextjs-toploader';
import { ClientLayout } from "@/components/layout/ClientLayout";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex`}
      >
        <NextTopLoader color="#FF5722" showSpinner={false} />
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
