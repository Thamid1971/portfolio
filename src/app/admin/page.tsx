import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, Wrench, MessageSquare, FileText } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [vlogCount, skillCount, testimonialCount, blogCount] = await Promise.all([
    prisma.vlog.count(),
    prisma.skill.count(),
    prisma.testimonial.count(),
    prisma.blogPost.count(),
  ]);

  const stats = [
    { label: "Vlogs", count: vlogCount, href: "/admin/vlogs", icon: Video },
    { label: "Skills", count: skillCount, href: "/admin/skills", icon: Wrench },
    { label: "Testimonials", count: testimonialCount, href: "/admin/testimonials", icon: MessageSquare },
    { label: "Blog Posts", count: blogCount, href: "/admin/blog", icon: FileText },
  ];

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Dashboard</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.href} href={stat.href}>
            <Card className="transition-colors hover:border-primary/50">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{stat.count}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
