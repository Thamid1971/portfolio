"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal, HoverCard } from "@/components/motion/ScrollReveal";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

interface Skill {
  id: string;
  name: string;
  category: string | null;
  icon: string | null;
  level: number;
}

interface Testimonial {
  id: string;
  name: string;
  role: string | null;
  company: string | null;
  avatar: string | null;
  quote: string;
  rating: number;
}

interface Vlog {
  id: string;
  title: string;
  description: string | null;
  thumbnail: string | null;
}

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  coverImage: string | null;
}

interface HomeData {
  skills: Skill[];
  testimonials: Testimonial[];
  vlogs: Vlog[];
  blogPosts: BlogPost[];
}

export default function HomeClient({ data }: { data: HomeData }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div>
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        {mounted && <HeroScene />}
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-primary">Future-Ready Developer</p>
          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
            Crafting <span className="gradient-text">Digital</span>
            <br />
            Experiences
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            A living portfolio built for tomorrow — dynamic vlogs, skills, testimonials, and blog posts
            managed through a custom admin panel.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/vlogs">
                Watch Vlogs <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/blog">Read Blog</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="skills" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">
              <span className="gradient-text">Skills</span>
            </h2>
            <p className="mb-12 text-center text-muted-foreground">Technologies I work with</p>
          </ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.skills.map((skill, i) => (
              <ScrollReveal key={skill.id} delay={i * 0.1}>
                <HoverCard>
                  <div className="glow-border rounded-xl border border-border bg-card p-6">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="text-2xl">{skill.icon}</span>
                      <div>
                        <h3 className="font-semibold">{skill.name}</h3>
                        {skill.category && (
                          <p className="text-xs text-muted-foreground">{skill.category}</p>
                        )}
                      </div>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                    <p className="mt-2 text-right text-xs text-muted-foreground">{skill.level}%</p>
                  </div>
                </HoverCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card/30">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
              Latest <span className="gradient-text">Vlogs</span>
            </h2>
          </ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {data.vlogs.map((vlog, i) => (
              <ScrollReveal key={vlog.id} delay={i * 0.1}>
                <HoverCard>
                  <Link href={`/vlogs/${vlog.id}`} className="glow-border block overflow-hidden rounded-xl border border-border bg-card">
                    {vlog.thumbnail && (
                      <img src={vlog.thumbnail} alt={vlog.title} className="aspect-video w-full object-cover" />
                    )}
                    <div className="p-5">
                      <h3 className="font-semibold">{vlog.title}</h3>
                      {vlog.description && (
                        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{vlog.description}</p>
                      )}
                    </div>
                  </Link>
                </HoverCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
              <span className="gradient-text">Testimonials</span>
            </h2>
          </ScrollReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {data.testimonials.map((t, i) => (
              <ScrollReveal key={t.id} delay={i * 0.1}>
                <HoverCard>
                  <div className="glow-border rounded-xl border border-border bg-card p-6">
                    <div className="mb-4 flex gap-1">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="mb-4 text-sm italic text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>
                    <div className="flex items-center gap-3">
                      {t.avatar && (
                        <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                      )}
                      <div>
                        <p className="text-sm font-semibold">{t.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {t.role}{t.company ? `, ${t.company}` : ""}
                        </p>
                      </div>
                    </div>
                  </div>
                </HoverCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card/30">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
              From the <span className="gradient-text">Blog</span>
            </h2>
          </ScrollReveal>
          <div className="grid gap-6 md:grid-cols-2">
            {data.blogPosts.map((post, i) => (
              <ScrollReveal key={post.id} delay={i * 0.1}>
                <HoverCard>
                  <Link href={`/blog/${post.slug}`} className="glow-border block overflow-hidden rounded-xl border border-border bg-card">
                    {post.coverImage && (
                      <img src={post.coverImage} alt={post.title} className="aspect-[2/1] w-full object-cover" />
                    )}
                    <div className="p-5">
                      <h3 className="font-semibold">{post.title}</h3>
                      {post.excerpt && (
                        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                      )}
                    </div>
                  </Link>
                </HoverCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl px-6 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Let&apos;s <span className="gradient-text">Connect</span>
            </h2>
            <p className="mb-8 text-muted-foreground">
              Interested in collaborating? Reach out and let&apos;s build something amazing together.
            </p>
            <Button size="lg" asChild>
              <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@example.com"}`}>Get in Touch</a>
            </Button>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
