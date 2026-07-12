import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/session";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const vlogs = await prisma.vlog.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(vlogs);
}

export async function POST(req: NextRequest) {
  try {
    await requireAuth();
    const body = await req.json();
    const vlog = await prisma.vlog.create({ data: body });
    return NextResponse.json(vlog, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
