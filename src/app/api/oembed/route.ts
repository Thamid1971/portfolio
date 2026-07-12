import { NextRequest, NextResponse } from "next/server";
import { fetchOEmbed } from "@/lib/oembed";

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");
  if (!url) {
    return NextResponse.json({ error: "URL required" }, { status: 400 });
  }

  try {
    const result = await fetchOEmbed(url);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Failed to fetch embed" }, { status: 500 });
  }
}
