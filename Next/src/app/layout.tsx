import type { Metadata } from "next";
import appConfig from "../../../amadeus.json";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:" + appConfig.next.port),
  title: {
    default: "Amadeus",
    template: "Amadeus | %s",
  },
  description: "Self hosted end-to-end encrypted cloud storage",
  applicationName: "Amadeus",
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Amadeus",
    description: "Self hosted end-to-end encrypted cloud storage",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Amadeus" }],
  },
  twitter: {
    card: "summary",
    title: "Amadeus",
    description: "Self hosted end-to-end encrypted cloud storage",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
