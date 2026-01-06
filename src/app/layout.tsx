import type { Metadata } from "next";
import { Cinzel, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-cinzel"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-space"
});

export const metadata: Metadata = {
  title: "Shark tank · Private Social Companions",
  description:
    "Invite-only luxury platform for verified adults seeking tasteful social companionship across global cities.",
  icons: {
    icon: "/favicon.ico"
  },
  openGraph: {
    title: "Shark tank",
    description: "Private. Verified. Discreet.",
    type: "website",
    locale: "en_US"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${cinzel.variable} ${spaceGrotesk.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
