import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClientShell } from "@/components/client-shell";
import "@/styles/globals.css";
import Analytics from "./analytics";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Hi It's Keerthan | Full Stack Developer",
  description:
    "Portfolio website for Divyakeerthan, a full stack developer building polished web and mobile products.",
  icons: {
    icon: "/logo-modified.png",
    shortcut: "/logo-modified.png",
    apple: "/logo-modified.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XG3E36PM2H"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-XG3E36PM2H');
    `}
        </Script>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
