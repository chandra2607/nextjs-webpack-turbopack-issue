export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { Roboto } from "next/font/google";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Next16 Repro",
  description: "Minimal reproduction for webpack vs turbopack behavior",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  console.log("[layout] RootLayout evaluated");
  return (
    <html lang="en">
      <body className={roboto.className}>{children}</body>
    </html>
  );
}
