import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mintqa.com"),
  title: {
    default: "MintQA — Test smarter. Ship better.",
    template: "%s | MintQA",
  },
  description:
    "A clearer way to understand website quality. MintQA brings functionality, accessibility, and performance checks into one thoughtful workflow.",
  applicationName: "MintQA",
  creator: "JIJUM Labs",
  publisher: "JIJUM Labs",
  openGraph: {
    type: "website",
    siteName: "MintQA",
    title: "MintQA — Test smarter. Ship better.",
    description:
      "A clearer way to understand website quality. Built by JIJUM Labs.",
  },
};
 
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
