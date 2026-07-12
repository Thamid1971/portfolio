import { UTApi } from "uploadthing/server";

export function isUploadthingEnabled() {
  return Boolean(process.env.UPLOADTHING_TOKEN);
}

export const utapi = new UTApi();
