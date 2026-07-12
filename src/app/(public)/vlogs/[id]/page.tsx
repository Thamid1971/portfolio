import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/motion/ScrollReveal";
import { VideoPlayer } from "@/components/content/VideoPlayer";
import { AttachmentList } from "@/components/content/AttachmentList";
import type { AttachmentMeta } from "@/lib/oembed";

export const dynamic = "force-dynamic";

export default async function VlogDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vlog = await prisma.vlog.findUnique({ where: { id, published: true } });
  if (!vlog) notFound();

  const attachments = (vlog.attachments as AttachmentMeta[] | null) ?? [];

  return (
    <PageTransition>
      <article className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="mb-4 text-4xl font-bold">{vlog.title}</h1>
        {vlog.description && (
          <p className="mb-8 text-lg text-muted-foreground">{vlog.description}</p>
        )}

        {vlog.embedUrl && (
          <div className="mb-8 overflow-hidden rounded-xl border border-border">
            <VideoPlayer url={vlog.embedUrl} />
          </div>
        )}

        {attachments.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-4 text-xl font-semibold">Attachments</h2>
            <AttachmentList attachments={attachments} />
          </div>
        )}
      </article>
    </PageTransition>
  );
}
