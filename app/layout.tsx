import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WINTEX Home Fashions | Design & Manufacturing Partner",
  description: "Home textile design development, embroidery, rapid sampling, and flexible production for the U.S. market.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
