import React from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { HexagonPattern } from "@/components/magicui/hexagon-pattern";
import { Blog } from "@/types/blog-type";
import Image from "next/image";

type CardBlogProps = Blog & { index: number };

export default function CardBlog({ banner_url, title, description, created_at, index }: CardBlogProps) {
  return (
    <Card className="h-full overflow-hidden rounded-none border-0 bg-transparent shadow-none">
      <CardHeader className="p-4">
        <div className="relative aspect-[16/10] overflow-hidden border border-border bg-card">
          <HexagonPattern
            radius={28}
            gap={12}
            className="fill-primary/30 stroke-primary/30 opacity-40"
          />
          <Image
            src={banner_url}
            alt={title}
            width={640}
            height={400}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="relative z-10 h-full w-full object-cover object-top grayscale-[20%] transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
          />
          <div className="absolute left-3 top-3 z-20 border border-border bg-background/90 px-2 py-1 text-[9px] uppercase tracking-[0.2em] text-primary backdrop-blur">
            #{String(index).padStart(3, "0")}
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-5 pb-6 pt-2">
        <div className="mb-3 flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
          <span>Article / MDX</span>
          {created_at && <time>{created_at}</time>}
        </div>
        <CardTitle className="font-serif text-2xl leading-[1.05] tracking-tight" data-testid={`blog-card-title-${title}`}>{title}</CardTitle>
        <CardDescription className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground" data-testid={`blog-card-description-${title}`}>
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  );
}
