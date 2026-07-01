import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "What Should I Throw — Fishing Advisor",
  description:
    "Tell us your water, your target, and the conditions. Get the technique, lure, and presentation that's actually working right now.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col depth-gradient">
        <nav className="w-full px-5 pt-8 pl-11">
          <div className="max-w-2xl mx-auto flex gap-6">
            <Link
              href="/"
              className="font-display uppercase tracking-widest text-sm text-fog/70 hover:text-brass transition-colors"
            >
              What to Throw
            </Link>
            <Link
              href="/gear"
              className="font-display uppercase tracking-widest text-sm text-fog/70 hover:text-brass transition-colors"
            >
              Rod &amp; Line
            </Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
