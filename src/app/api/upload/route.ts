import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/session";
import { isUploadthingEnabled, utapi } from "@/lib/uploadthing";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

async function uploadLocally(file: File) {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });

  const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
  const filePath = path.join(uploadDir, safeName);
  await writeFile(filePath, buffer);

  return {
    name: file.name,
    url: `/uploads/${safeName}`,
    type: file.type,
    size: file.size,
  };
}

export async function POST(req: NextRequest) {
  try {
    await requireAuth();
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (isUploadthingEnabled()) {
      const uploaded = await utapi.uploadFiles(file);

      if (uploaded.error) {
        return NextResponse.json({ error: uploaded.error.message }, { status: 500 });
      }

      return NextResponse.json({
        name: uploaded.data.name,
        url: uploaded.data.ufsUrl,
        type: uploaded.data.type ?? file.type,
        size: uploaded.data.size ?? file.size,
      });
    }

    return NextResponse.json(await uploadLocally(file));
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
