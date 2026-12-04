import type { Metadata } from "next";
import { Chakra_Petch, JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "next-themes";
import "@/styles/globals.css";
import { NextIntlClientProvider } from "next-intl";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/navbar/navbar";
import { Toaster } from "sonner";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { getMessages } from "next-intl/server";

const fontDisplay = Chakra_Petch({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Herman Riah - Web Developer Portfolio",
  description:
    "Showcasing the work and services of Herman Riah, a passionate web developer specializing in modern, responsive, and high-performance websites.",
  icons: {
    icon: "/riahcode-mark.svg",
  },
  keywords: [
    "Herman Riah",
    "Web Developer",
    "Portfolio",
    "Frontend",
    "Backend",
    "React",
    "Next.js",
    "TypeScript",
    "UI/UX",
    "Web Development Services",
  ],
  authors: [
    { name: "Herman Riah", url: "https://herman-riah19.vercel.app/en" },
  ],
  creator: "Herman Riah",
  openGraph: {
    title: "Herman Riah - Web Developer Portfolio",
    description:
      "Discover my web development projects and services. Let's build something amazing together!",
    url: "https://herman-riah19.vercel.app/en",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Herman Riah Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Herman Riah - Web Developer Portfolio",
    description: "Explore my web development work and services.",
    images: ["/og-image.png"],
  },
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const message = await getMessages({ locale });

  return (
    <html lang={locale} suppressHydrationWarning className="dark">
      <body
        className={cn(
          "bg-background font-sans antialiased overflow-x-hidden",
          fontDisplay.variable,
          fontMono.variable
        )}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <NextIntlClientProvider messages={message}>
            <TooltipProvider>
              <Navbar />
              {children}
              <Toaster />
            </TooltipProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
