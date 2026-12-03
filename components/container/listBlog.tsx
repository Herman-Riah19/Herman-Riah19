"use client";

import { Blog } from "@/types/blog-type";
import Link from "next/link";
import React from "react";
import CardBlog from "@/components/card/card-blog";
import { useLocale, useTranslations } from "next-intl";
import { BLUR_FADE_DELAY } from "@/lib/constant";
import BlurFade from "./blur-fade";
import { Terminal } from "lucide-react";

interface ListBlogProps {
  blogs: Blog[];
}

export function ListBlog({ blogs }: ListBlogProps) {
  const locale = useLocale();
  const t = useTranslations("Blog");

  return (
    <div className="w-full border-t border-border bg-background text-foreground font-mono">
      <div className="px-4 sm:px-8 lg:px-12 py-16 lg:py-20">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <div className="flex flex-col space-y-3 max-w-3xl mb-10">
            <div className="flex items-center gap-2 text-xs uppercase text-muted-foreground tracking-widest">
              <Terminal className="w-3.5 h-3.5" />
              <span>05 // Blog</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif tracking-tight leading-none" data-testid="features-checkout">
              {t("Title")}
            </h2>
            <span className="block h-1 w-14 rounded-full bg-primary/80" />
            <p
              className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl"
              data-testid="features-description"
            >
              {t("Description")}
            </p>
          </div>
        </BlurFade>
        <section className="grid sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-border border border-border">
          {blogs.map((blog, idx) => (
            <Link key={idx} href={`/${locale}/blog/${blog.fileName}`} className="bg-card">
              <CardBlog {...blog} />
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
