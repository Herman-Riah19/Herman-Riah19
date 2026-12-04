"use client";

import { Blog } from "@/types/blog-type";
import Link from "next/link";
import React from "react";
import CardBlog from "@/components/card/card-blog";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { BLUR_FADE_DELAY } from "@/lib/constant";
import BlurFade from "./blur-fade";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/container/section-heading";

interface ListBlogProps {
  blogs: Blog[];
}

export function ListBlog({ blogs }: ListBlogProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("Blog");

  return (
    <div className="w-full text-foreground">
      <div className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <SectionHeading
            eyebrow="Knowledge feed / 05"
            title={t("Title")}
            titleAs={pathname === `/${locale}/blog` ? "h1" : "h2"}
            size="display"
            description={t("Description")}
            stats={[
              { label: "Entries", value: String(blogs.length).padStart(2, "0") },
              { label: "Status", value: "Live", indicator: true },
            ]}
          />
        </BlurFade>
        <section aria-label="Blog articles" className="grid grid-cols-1 border-l border-t border-border md:grid-cols-2 xl:grid-cols-3">
          {blogs.map((blog, idx) => (
            <Link
              key={blog.fileName}
              href={`/${locale}/blog/${blog.fileName}`}
              className="group relative border-b border-r border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
            >
              <CardBlog {...blog} index={idx + 1} />
              <ArrowUpRight
                aria-hidden="true"
                className="absolute right-5 top-5 h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary"
              />
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
