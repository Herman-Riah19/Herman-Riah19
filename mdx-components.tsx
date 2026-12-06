import type { MDXComponents } from 'mdx/types'
import Image, { type ImageProps } from 'next/image'
import { isValidElement, type ComponentProps, type ReactNode } from 'react'
import { Terminal } from './components/magicui/terminal'
import { FlowDiagram } from './components/mdx/flow-diagram'
import { FileTree } from './components/mdx/file-tree'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/cjs/styles/prism'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="mb-5 mt-10 font-serif text-4xl leading-tight tracking-tight text-foreground">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="mb-4 mt-10 border-b border-border pb-3 font-serif text-3xl font-medium tracking-tight text-foreground">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-3 mt-8 font-serif text-xl font-medium tracking-tight text-primary">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mb-2 mt-6 text-lg font-semibold text-foreground">
        {children}
      </h4>
    ),
    p: ({ children }) => (
      <p className="my-4 leading-7 text-foreground/90">{children}</p>
    ),
    ol: ({ children }) => (
      <ol className="my-4 ml-6 list-decimal space-y-2 pl-2 marker:text-primary">
        {children}
      </ol>
    ),
    ul: ({ children }) => (
      <ul className="my-4 ml-6 list-disc space-y-2 pl-2 marker:text-primary">
        {children}
      </ul>
    ),
    li: ({ children }) => (
      <li className="pl-1 leading-7 text-foreground/90">{children}</li>
    ),
    a: ({ children, ...props }) => (
      <a
        className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
        {...props}
      >
        {children}
      </a>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-2 border-primary pl-4 italic text-muted-foreground">
        {children}
      </blockquote>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    table: ({ children }) => (
      <table className="my-6 w-full border-collapse text-left text-sm">
        {children}
      </table>
    ),
    th: ({ children }) => (
      <th className="border border-border bg-muted px-3 py-2 font-semibold">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border border-border px-3 py-2">{children}</td>
    ),
    hr: () => (
      <hr className="my-8 border-border" />
    ),
    img: (props) => (
      <Image
        sizes="100vw"
        width={100}
        height={100}
        className="my-6 h-auto max-w-full rounded-md"
        {...(props as ImageProps)}
      />
    ),
    code: ({ children, ...props }: ComponentProps<'code'>) => (
      <code
        className="break-words rounded bg-muted px-1.5 py-0.5 font-mono text-[0.875em] text-primary"
        {...props}
      >
        {children}
      </code>
    ),
    pre: ({ children }: ComponentProps<'pre'>) => {
      const codeElement = isValidElement<{
        className?: string
        children?: ReactNode
      }>(children)
        ? children
        : null
      const className = codeElement?.props.className ?? ''
      const code = codeElement?.props.children ?? children
      const language = /language-([\w+-]+)/.exec(className)?.[1] ?? 'text'

      // Dedicated renderers for structural content, so it does not look like a
      // code terminal. Regular code keeps the Terminal + Prism treatment below.
      if (typeof code === 'string' && language === 'flow') {
        return <FlowDiagram source={code} />
      }

      if (typeof code === 'string' && language === 'tree') {
        return <FileTree source={code} />
      }

      if (typeof code !== 'string') {
        return (
          <pre className="my-6 overflow-x-auto rounded-xl border border-border bg-zinc-950 p-4 font-mono text-sm text-zinc-100">
            {code}
          </pre>
        )
      }

      return (
        <div className="my-6 overflow-hidden rounded-xl border border-border shadow-sm">
          <Terminal
            mode="window"
            title={language}
            status=""
            className="h-auto"
            contentClassName="overflow-x-auto"
          >
            <SyntaxHighlighter
              language={language}
              style={oneDark}
              PreTag="div"
              wrapLongLines
              customStyle={{
                margin: 0,
                padding: '1rem',
                background: 'transparent',
                fontSize: '0.875rem',
                lineHeight: 1.7,
              }}
              codeTagProps={{
                style: {
                  background: 'transparent',
                },
              }}
            >
              {code}
            </SyntaxHighlighter>
          </Terminal>
        </div>
      )
    },
    ...components,
  }
}