import { prisma } from "@/lib/prisma";
import HomeClient from "@/components/home/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [skills, testimonials, vlogs, blogPosts] = await Promise.all([
    prisma.skill.findMany({ where: { visible: true }, orderBy: { order: "asc" } }),
    prisma.testimonial.findMany({ where: { visible: true }, orderBy: { order: "asc" } }),
    prisma.vlog.findMany({ where: { published: true }, orderBy: { createdAt: "desc" }, take: 2 }),
    prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" }, take: 2 }),
  ]);

  return <HomeClient data={{ skills, testimonials, vlogs, blogPosts }} />;
}
