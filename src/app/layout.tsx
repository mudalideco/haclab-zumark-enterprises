import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zumark Enterprises | Pest Control in Kampala, Uganda",
  description:
    "Trusted pest control and fumigation in Makindye, Kampala. Bedbugs, termites, cockroaches, rodents, snakes, mosquitoes. Registered products, same-day service.",
  keywords: [
    "pest control Kampala",
    "fumigation Uganda",
    "termite control",
    "bedbug treatment",
    "Zumark Enterprises",
    "pest control Makindye",
  ],
  openGraph: {
    title: "Zumark Enterprises | Professional Pest Control & Fumigation",
    description:
      "Trusted pest control and fumigation services in Makindye, Kampala. Registered products. Trained technicians. Same-day service.",
    type: "website",
    locale: "en_UG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen flex flex-col font-sans">
        <SmoothScrollProvider>
          <h1 className="sr-only">Zumark Enterprises - Professional Pest Control &amp; Fumigation in Kampala, Uganda</h1>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
