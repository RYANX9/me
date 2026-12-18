import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./screens.css";
import "./site-chrome.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Ahmed Messaad",
  description:
    "Medical imaging, computer vision, self-supervised learning and reinforcement learning projects by Ahmed Messaad.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
