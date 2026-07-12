import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.blogPost.deleteMany();
  await prisma.vlog.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.testimonial.deleteMany();

  await prisma.skill.createMany({
    data: [
      { name: "React / Next.js", category: "Frontend", level: 95, order: 1, icon: "⚛️" },
      { name: "TypeScript", category: "Language", level: 90, order: 2, icon: "📘" },
      { name: "Three.js / WebGL", category: "3D", level: 85, order: 3, icon: "🎮" },
      { name: "Node.js", category: "Backend", level: 88, order: 4, icon: "🟢" },
      { name: "UI/UX Design", category: "Design", level: 82, order: 5, icon: "🎨" },
      { name: "DevOps", category: "Infrastructure", level: 75, order: 6, icon: "☁️" },
    ],
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Sarah Chen",
        role: "CTO",
        company: "NovaTech",
        quote: "An exceptional developer who brings creative vision and technical excellence to every project.",
        rating: 5,
        order: 1,
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      },
      {
        name: "Marcus Rivera",
        role: "Product Lead",
        company: "PixelForge",
        quote: "The 3D portfolio experience was stunning. Delivered ahead of schedule with incredible attention to detail.",
        rating: 5,
        order: 2,
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      },
      {
        name: "Elena Kowalski",
        role: "Design Director",
        company: "Studio Arc",
        quote: "A rare blend of engineering skill and design sensibility. Highly recommend for any ambitious project.",
        rating: 5,
        order: 3,
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      },
    ],
  });

  await prisma.vlog.createMany({
    data: [
      {
        title: "Building a Future-Proof Portfolio",
        description: "Walkthrough of creating a modern 3D portfolio with dynamic CMS.",
        embedUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
        published: true,
      },
      {
        title: "3D Web Experiences with React Three Fiber",
        description: "Deep dive into WebGL, particles, and scroll-driven animations.",
        embedUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
        published: true,
      },
    ],
  });

  await prisma.blogPost.createMany({
    data: [
      {
        title: "Why I Built This Portfolio for the Future",
        slug: "why-i-built-this-portfolio",
        excerpt: "A look at the tech choices behind a portfolio designed to stay relevant for years.",
        coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=400&fit=crop",
        published: true,
        publishedAt: new Date(),
        content: {
          type: "doc",
          content: [
            {
              type: "heading",
              attrs: { level: 2 },
              content: [{ type: "text", text: "Building for Tomorrow" }],
            },
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "This portfolio isn't just a showcase — it's a living platform. Every skill, vlog, testimonial, and blog post is managed through a custom admin panel, so the site evolves as I do.",
                },
              ],
            },
            {
              type: "heading",
              attrs: { level: 3 },
              content: [{ type: "text", text: "Tech Stack Highlights" }],
            },
            {
              type: "bulletList",
              content: [
                {
                  type: "listItem",
                  content: [
                    {
                      type: "paragraph",
                      content: [{ type: "text", text: "Next.js 15 for full-stack performance" }],
                    },
                  ],
                },
                {
                  type: "listItem",
                  content: [
                    {
                      type: "paragraph",
                      content: [{ type: "text", text: "React Three Fiber for immersive 3D" }],
                    },
                  ],
                },
                {
                  type: "listItem",
                  content: [
                    {
                      type: "paragraph",
                      content: [{ type: "text", text: "Tiptap editor with embed & attachment support" }],
                    },
                  ],
                },
              ],
            },
          ],
        },
      },
      {
        title: "Embedding Media in Blog Posts",
        slug: "embedding-media-in-blog-posts",
        excerpt: "How the link embed system works for videos, social posts, and file attachments.",
        published: true,
        publishedAt: new Date(),
        content: {
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Paste any YouTube, Vimeo, or social link and it auto-embeds. Upload PDFs or images as attachments — they become downloadable links in your posts.",
                },
              ],
            },
          ],
        },
      },
    ],
  });

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
