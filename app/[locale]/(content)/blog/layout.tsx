import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Blog - Herman Riah",
  description: "All my blog",
  icons: {
    icon: "/riahcode-mark.svg",
  },
  authors: [{ name: "Herman Riah", url: "https://hermanriah.com" }],
  keywords: ["blog", "herman riah", "articles", "tech", "development"],
  openGraph: {
    title: "Blog - Herman Riah",
    description: "All my blog",
    url: "https://hermanriah.com/blog",
    siteName: "Herman Riah Blog",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Blog - Herman Riah",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog - Herman Riah",
    description: "All my blog",
    images: ["/og-image.png"],
  },
};

export default function LayoutBlog({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage: "linear-gradient(to bottom, black, transparent 78%)",
        }}
      />
      <div className="relative mx-auto max-w-[1440px]">{children}</div>
    </main>
  );
}
