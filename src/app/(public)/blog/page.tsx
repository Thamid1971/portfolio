import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { PageTransition, ScrollReveal, HoverCard } from "@/components/motion/ScrollReveal";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="mb-4 text-4xl font-bold">
          <span className="gradient-text">Blog</span>
        </h1>
        <p className="mb-12 text-muted-foreground">Thoughts, tutorials, and updates</p>

        <div className="space-y-8">
          {posts.map((post, i) => (
            <ScrollReveal key={post.id} delay={i * 0.1}>
              <HoverCard>
                <Link
                  href={`/blog/${post.slug}`}
                  className="glow-border block overflow-hidden rounded-xl border border-border bg-card"
                >
                  {post.coverImage && (
                    <img src={post.coverImage} alt={post.title} className="aspect-[2/1] w-full object-cover" />
                  )}
                  <div className="p-6">
                    <p className="mb-2 text-xs text-primary">
                      {post.publishedAt ? formatDate(post.publishedAt) : ""}
                    </p>
                    <h2 className="text-xl font-semibold">{post.title}</h2>
                    {post.excerpt && (
                      <p className="mt-2 text-muted-foreground">{post.excerpt}</p>
                    )}
                  </div>
                </Link>
              </HoverCard>
            </ScrollReveal>
          ))}
        </div>

        {posts.length === 0 && (
          <p className="text-center text-muted-foreground">No blog posts published yet.</p>
        )}
      </div>
    </PageTransition>
  );
}
