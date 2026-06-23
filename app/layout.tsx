import type { Metadata } from "next";

import { Providers } from "@/context/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Golf Impact Platform",
    template: "%s | Golf Impact Platform",
  },
  description: "A premium subscription platform for golf, prizes, and charitable giving.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground min-h-screen antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
