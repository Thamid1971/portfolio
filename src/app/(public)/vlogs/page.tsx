import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Play } from "lucide-react";
import { PageTransition } from "@/components/motion/ScrollReveal";
import { ScrollReveal, HoverCard } from "@/components/motion/ScrollReveal";

export const dynamic = "force-dynamic";

export default async function VlogsPage() {
  const vlogs = await prisma.vlog.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="mb-4 text-4xl font-bold">
          <span className="gradient-text">Vlogs</span>
        </h1>
        <p className="mb-12 text-muted-foreground">Video logs and creative content</p>

        <div className="grid gap-8 sm:grid-cols-2">
          {vlogs.map((vlog, i) => (
            <ScrollReveal key={vlog.id} delay={i * 0.1}>
              <HoverCard>
                <Link
                  href={`/vlogs/${vlog.id}`}
                  className="glow-border group block overflow-hidden rounded-xl border border-border bg-card"
                >
                  <div className="relative">
                    {vlog.thumbnail ? (
                      <img src={vlog.thumbnail} alt={vlog.title} className="aspect-video w-full object-cover" />
                    ) : (
                      <div className="flex aspect-video items-center justify-center bg-muted">
                        <Play className="h-12 w-12 text-muted-foreground" />
                      </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                      <Play className="h-16 w-16 text-white" />
                    </div>
                  </div>
                  <div className="p-5">
                    <h2 className="text-lg font-semibold">{vlog.title}</h2>
                    {vlog.description && (
                      <p className="mt-2 text-sm text-muted-foreground">{vlog.description}</p>
                    )}
                  </div>
                </Link>
              </HoverCard>
            </ScrollReveal>
          ))}
        </div>

        {vlogs.length === 0 && (
          <p className="text-center text-muted-foreground">No vlogs published yet.</p>
        )}
      </div>
    </PageTransition>
  );
}
