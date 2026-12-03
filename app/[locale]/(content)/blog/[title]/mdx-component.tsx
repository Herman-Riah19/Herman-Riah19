import { MDXRemote } from "next-mdx-remote/rsc";
import { useMDXComponents } from "@/mdx-components";

export function MdxContent({ content }: { content: string }) {
  const components = useMDXComponents({});

  return (
    <article className="max-w-none text-sm leading-7 text-foreground sm:text-base">
      <MDXRemote source={content} components={components} />
    </article>
  );
}
