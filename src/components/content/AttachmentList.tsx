import { Download, FileText, Image as ImageIcon } from "lucide-react";
import type { AttachmentMeta } from "@/lib/oembed";

export function AttachmentList({ attachments }: { attachments: AttachmentMeta[] }) {
  return (
    <div className="space-y-3">
      {attachments.map((att, i) => (
        <a
          key={i}
          href={att.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/50"
        >
          {att.type.startsWith("image/") ? (
            <ImageIcon className="h-5 w-5 text-primary" />
          ) : (
            <FileText className="h-5 w-5 text-primary" />
          )}
          <span className="flex-1 text-sm">{att.name}</span>
          <Download className="h-4 w-4 text-muted-foreground" />
        </a>
      ))}
    </div>
  );
}
