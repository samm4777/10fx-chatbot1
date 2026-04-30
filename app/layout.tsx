import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "10FX Trading Academy | AI Support",
  description: "Your personal AI support agent for 10FX Trading Academy.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
   <body suppressHydrationWarning={true}>{children}</body>
    </html>
  );
}