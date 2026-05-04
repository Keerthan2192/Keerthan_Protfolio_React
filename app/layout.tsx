import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClientShell } from "@/components/client-shell";
import "@/styles/globals.css";
import Analytics from "./analytics";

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
        <Analytics />
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
