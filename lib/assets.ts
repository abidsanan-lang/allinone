import "server-only";
import fs from "node:fs";
import path from "node:path";

/** Resolve a /public path, or null when the file has not been added yet. */
export function publicFile(src: string): string | null {
  const file = path.join(process.cwd(), "public", src);
  return fs.existsSync(file) ? file : null;
}

/** Width and height from a PNG header, so the logo is never stretched. */
export function pngSize(src: string): { width: number; height: number } | null {
  const file = publicFile(src);
  if (!file) return null;
  const fd = fs.openSync(file, "r");
  try {
    const head = Buffer.alloc(24);
    fs.readSync(fd, head, 0, 24, 0);
    if (head.toString("latin1", 1, 4) !== "PNG") return null;
    return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
  } finally {
    fs.closeSync(fd);
  }
}
