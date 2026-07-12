import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/utils";
import { PageTransition } from "@/components/motion/ScrollReveal";
import { ContentRenderer } from "@/components/content/ContentRenderer";
import { AttachmentList } from "@/components/content/AttachmentList";
import type { AttachmentMeta } from "@/lib/oembed";

export const dynamic = "force-dynamic";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug, published: true } });
  if (!post) notFound();

  const attachments = (post.attachments as AttachmentMeta[] | null) ?? [];

  return (
    <PageTransition>
      <article className="mx-auto max-w-3xl px-6 py-16">
        {post.coverImage && (
          <img
            src={post.coverImage}
            alt={post.title}
            className="mb-8 aspect-[2/1] w-full rounded-xl object-cover"
          />
        )}
        <p className="mb-2 text-sm text-primary">
          {post.publishedAt ? formatDate(post.publishedAt) : ""}
        </p>
        <h1 className="mb-6 text-4xl font-bold">{post.title}</h1>
        {post.excerpt && (
          <p className="mb-8 text-lg text-muted-foreground">{post.excerpt}</p>
        )}

        <ContentRenderer content={post.content} />

        {attachments.length > 0 && (
          <div className="mt-12 border-t border-border pt-8">
            <h2 className="mb-4 text-xl font-semibold">Attachments</h2>
            <AttachmentList attachments={attachments} />
          </div>
        )}
      </article>
    </PageTransition>
  );
}
