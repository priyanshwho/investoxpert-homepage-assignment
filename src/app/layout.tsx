import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InvestoXpert | Your real estate partner",
  description: "Explore properties and make informed real estate decisions with InvestoXpert.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
