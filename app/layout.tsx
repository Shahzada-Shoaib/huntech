import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Huntech — Software Agency",
  description: "Huntech builds custom software, designs digital products and integrates AI into everyday workflows.",
  icons: {
    icon: "/logo-H.png",
    shortcut: "/logo-H.png",
    apple: "/logo-H.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
