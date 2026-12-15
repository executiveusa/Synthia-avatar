import { createHash, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { POST as publicChat } from "../agent-chat/route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 8192;
const MAX_QUERY_LENGTH = 1000;
const TOKEN_FORMAT = /^[A-Za-z0-9_-]{43,128}$/;

function json(data: object, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

function authorized(request: NextRequest): boolean {
  const expected = process.env.INSTINCT_BRIDGE_TOKEN;
  if (!expected || !TOKEN_FORMAT.test(expected)) return false;

  const header = request.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return false;
  const provided = header.slice(7);
  if (!TOKEN_FORMAT.test(provided)) return false;

  const digest = (token: string) => createHash("sha256").update(token).digest();
  return timingSafeEqual(digest(expected), digest(provided));
}

async function readQuery(request: NextRequest): Promise<string | null> {
  if (request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase() !== "application/json") return null;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const buffer = new Uint8Array(MAX_BODY_BYTES);
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (size + value.byteLength > buffer.byteLength) {
        await reader.cancel();
        return null;
      }
      buffer.set(value, size);
      size += value.byteLength;
    }
    const body: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, size)));
    if (!body || typeof body !== "object" || !("query" in body) || typeof body.query !== "string") return null;
    const query = body.query.trim();
    return query.length && query.length <= MAX_QUERY_LENGTH ? query : null;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export function GET(request: NextRequest) {
  if (!authorized(request)) return json({ error: "unauthorized" }, 401);
  return json({ agent: "Alex", scope: "public-business", readOnly: true });
}

export async function POST(request: NextRequest) {
  if (!authorized(request)) return json({ error: "unauthorized" }, 401);
  const query = await readQuery(request);
  if (!query) return json({ error: "invalid_query" }, 400);

  // Call the existing public handler in process. Never forward auth, user-supplied
  // routing data, or a requested mode; this bridge cannot call the mentor.
  const response = await publicChat(new NextRequest("http://localhost/api/agent-chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mode: "public", messages: [{ role: "user", content: query }] }),
  }));
  if (!response.ok) return json({ error: "reply_unavailable" }, 502);
  const result = await response.json();
  if (result.mode !== "public" || typeof result.reply !== "string") {
    return json({ error: "reply_unavailable" }, 502);
  }
  return json({ agent: "Alex", reply: result.reply, humanHandoff: result.escalate === true });
}
