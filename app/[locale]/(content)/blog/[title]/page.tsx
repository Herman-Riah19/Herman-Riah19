import { loadPost } from "@/lib/mdx";
import { MdxContent } from "./mdx-component";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/container/section-heading";
import { HexagonPattern } from "@/components/magicui/hexagon-pattern";

export default async function PageDetailBlog({
  params,
}: {
  params: Promise<{ locale: string; title: string }>;
}) {
  const { locale, title } = await params;
  const post = loadPost(title);

  const { frontmatter, content } = post;

  return (
    <div className="w-full px-5 py-10 text-foreground sm:px-8 lg:px-12 lg:py-14">
      <article className="mx-auto max-w-7xl">
        <Link
          href={`/${locale}/blog`}
          className="mb-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Retour aux articles
        </Link>

        <SectionHeading
          eyebrow={`Article / ${title}`}
          title={frontmatter.title}
          titleAs="h1"
          size="display"
          description={frontmatter.description}
          stats={[
            { label: "Published", value: frontmatter.created_at, compact: true },
            { label: "Source", value: "MDX // Live", indicator: true },
          ]}
        />

        {frontmatter.banner_url && (
          <figure className="mt-8 border border-border bg-card p-2">
            <div className="relative aspect-[16/8] overflow-hidden border border-border bg-background">
              <HexagonPattern
                radius={32}
                gap={14}
                className="fill-primary/30 stroke-primary/30 opacity-40"
              />
              <img
                src={frontmatter.banner_url}
                alt={frontmatter.title}
                className="relative z-10 h-full w-full object-cover"
              />
            </div>
            <figcaption className="flex justify-between px-2 pt-2 text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              <span>Visual / 01</span>
              <span>System image</span>
            </figcaption>
          </figure>
        )}

        <div className="mt-10 max-w-5xl pl-5 sm:pl-8 lg:pl-12">
          <MdxContent content={content} />
        </div>

        <footer className="mt-12 flex items-center justify-between border-t border-border py-5 text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
          <span>End of record</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            System active
          </span>
        </footer>
      </article>
    </div>
  );
}
