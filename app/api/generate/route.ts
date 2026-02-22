import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { buildSystemPrompt, buildUserPrompt } from "@/lib/prompts";
import { parseAndValidate } from "@/lib/validate";
import type { GenerateRequest, ApiError } from "@/lib/types";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

function errorResponse(error: string, code: ApiError["code"], status: number) {
  return NextResponse.json<ApiError>({ error, code }, { status });
}

export async function POST(req: NextRequest) {
  // ── Guard: API key must be configured ─────────────────────────────────────
  if (!process.env.ANTHROPIC_API_KEY) {
    return errorResponse(
      "Server is missing ANTHROPIC_API_KEY — add it to .env.local",
      "GENERATION_FAILED",
      500,
    );
  }

  // ── Parse & validate request body ────────────────────────────────────────
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return errorResponse("Invalid JSON body", "INVALID_INPUT", 400);
  }

  if (typeof body !== "object" || body === null) {
    return errorResponse("Request body must be an object", "INVALID_INPUT", 400);
  }

  const { genre, topic } = body as Record<string, unknown>;

  if (typeof genre !== "string" || genre.trim() === "") {
    return errorResponse('"genre" is required and must be a non-empty string', "INVALID_INPUT", 400);
  }

  if (genre.trim().length > 100) {
    return errorResponse('"genre" must be 100 characters or fewer', "INVALID_INPUT", 400);
  }

  if (topic !== undefined && (typeof topic !== "string" || topic.trim().length > 200)) {
    return errorResponse('"topic" must be a string of 200 characters or fewer', "INVALID_INPUT", 400);
  }

  const request: GenerateRequest = {
    genre: genre.trim(),
    topic: typeof topic === "string" && topic.trim() ? topic.trim() : undefined,
  };

  // ── Call Claude ───────────────────────────────────────────────────────────
  let rawContent: string;
  try {
    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 4096,
      system: buildSystemPrompt(),
      messages: [{ role: "user", content: buildUserPrompt(request) }],
    });

    const block = message.content[0];
    if (block.type !== "text") {
      return errorResponse("Unexpected model response format", "GENERATION_FAILED", 502);
    }
    rawContent = block.text;
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    if (msg.includes("rate") || msg.includes("429")) {
      return errorResponse("Rate limit reached — please wait a moment", "RATE_LIMITED", 429);
    }
    return errorResponse(`Generation failed: ${msg}`, "GENERATION_FAILED", 502);
  }

  // ── Parse & validate response ─────────────────────────────────────────────
  try {
    const data = parseAndValidate(rawContent);
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Parse error";
    return errorResponse(`Could not parse model output: ${msg}`, "PARSE_FAILED", 502);
  }
}
