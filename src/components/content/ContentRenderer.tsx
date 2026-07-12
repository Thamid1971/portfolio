/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { VideoPlayer } from "./VideoPlayer";

interface ContentRendererProps {
  content: any;
}

function renderNode(node: any, key: number): React.ReactNode {
  if (!node) return null;

  switch (node.type) {
    case "doc":
      return node.content?.map((child: any, i: number) => renderNode(child, i));
    case "paragraph":
      return (
        <p key={key} className="mb-4 text-muted-foreground leading-relaxed">
          {node.content?.map((child: any, i: number) => renderNode(child, i))}
        </p>
      );
    case "heading": {
      const level = node.attrs?.level || 2;
      const children = node.content?.map((child: any, i: number) => renderNode(child, i));
      const className = "mb-3 mt-6 font-bold text-foreground";
      if (level === 1) return <h1 key={key} className={className}>{children}</h1>;
      if (level === 3) return <h3 key={key} className={className}>{children}</h3>;
      if (level === 4) return <h4 key={key} className={className}>{children}</h4>;
      return <h2 key={key} className={className}>{children}</h2>;
    }
    case "text": {
      let text: React.ReactNode = node.text;
      if (node.marks) {
        for (const mark of node.marks) {
          if (mark.type === "bold") text = <strong key={key}>{text}</strong>;
          if (mark.type === "italic") text = <em key={key}>{text}</em>;
          if (mark.type === "code") text = <code key={key}>{text}</code>;
          if (mark.type === "link")
            text = (
              <a key={key} href={mark.attrs?.href} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                {text}
              </a>
            );
        }
      }
      return text;
    }
    case "bulletList":
      return (
        <ul key={key} className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground">
          {node.content?.map((child: any, i: number) => renderNode(child, i))}
        </ul>
      );
    case "orderedList":
      return (
        <ol key={key} className="mb-4 list-decimal space-y-1 pl-6 text-muted-foreground">
          {node.content?.map((child: any, i: number) => renderNode(child, i))}
        </ol>
      );
    case "listItem":
      return (
        <li key={key}>
          {node.content?.map((child: any, i: number) => renderNode(child, i))}
        </li>
      );
    case "codeBlock":
      return (
        <pre key={key} className="mb-4 overflow-x-auto rounded-lg bg-muted p-4 text-sm">
          <code>{node.content?.[0]?.text || ""}</code>
        </pre>
      );
    case "image":
      return (
        <img
          key={key}
          src={node.attrs?.src}
          alt={node.attrs?.alt || ""}
          className="my-4 max-w-full rounded-lg"
        />
      );
    case "embed":
      return (
        <div key={key} className="my-6">
          {node.attrs?.provider === "youtube" || node.attrs?.provider === "vimeo" ? (
            <div className="overflow-hidden rounded-xl border border-border">
              <VideoPlayer url={node.attrs?.url} />
            </div>
          ) : (
            <div
              dangerouslySetInnerHTML={{ __html: node.attrs?.html || "" }}
              className="rounded-xl border border-border p-4"
            />
          )}
        </div>
      );
    case "attachment":
      return (
        <a
          key={key}
          href={node.attrs?.url}
          target="_blank"
          rel="noopener noreferrer"
          className="my-2 flex items-center gap-2 rounded-lg border border-border bg-card p-3 text-sm text-primary hover:border-primary/50"
        >
          📎 {node.attrs?.name || "Download attachment"}
        </a>
      );
    default:
      return node.content?.map((child: any, i: number) => renderNode(child, i));
  }
}

export function ContentRenderer({ content }: ContentRendererProps) {
  return <div className="prose-custom">{renderNode(content, 0)}</div>;
}
