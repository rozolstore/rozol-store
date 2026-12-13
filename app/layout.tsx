
import type { Metadata } from "next";
import "./globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata: Metadata = {
  title: "EISHQ",
  description: "Luxury Within Reach",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta
          name="google-site-verification"
          content="cDyVer7KAw8I15ecvUqjPN_8c8aFQtehTdNQktRrgK4"
        />
      </head>

      <body>{children}</body>

      <GoogleAnalytics gaId="G-XL3KD18BN5" />
    </html>
  );
}
