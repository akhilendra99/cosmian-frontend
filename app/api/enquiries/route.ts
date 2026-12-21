import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return new Response(null, { status: 415 });
  }
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });
  const chunks: Uint8Array[] = [];
  let size = 0;
  let value;
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > 16384) {
        await reader.cancel();
        return new Response(null, { status: 413 });
      }
      chunks.push(chunk.value);
    }
    value = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch { return new Response(null, { status: 400 }); }

  const fields = ["name", "email", "message", "subject"] as const;
  if (fields.some(field => typeof value?.[field] !== "string" || !value[field].trim())) {
    return new Response(null, { status: 422 });
  }
  const entry = Object.fromEntries(fields.map(field => [field, value[field].trim() as string]));
  if (entry.name.length > 100 || entry.email.length > 254 || entry.message.length > 2000 ||
    entry.subject.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) {
    return new Response(null, { status: 422 });
  }
  const directory = process.env.COSMIAN_ENQUIRY_DIR || path.join(process.cwd(), ".data", "enquiries");
  try {
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, randomUUID()+".json"), JSON.stringify({ ...entry, received: new Date().toISOString() }), { flag: "wx", mode: 0o600 });
  } catch { return new Response(null, { status: 503 }); }
  return Response.json({ received: true }, { status: 201 });
}
