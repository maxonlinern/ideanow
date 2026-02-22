import type { YouTubeIdea, GenerateResponse } from "./types";

class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

function validateIdea(raw: unknown, index: number): YouTubeIdea {
  if (typeof raw !== "object" || raw === null) {
    throw new ValidationError(`Idea ${index} is not an object`);
  }

  const obj = raw as Record<string, unknown>;

  const requiredStrings = ["id", "title", "hook", "thumbnailText", "cta"] as const;
  for (const key of requiredStrings) {
    if (typeof obj[key] !== "string" || (obj[key] as string).trim() === "") {
      throw new ValidationError(`Idea ${index}: "${key}" must be a non-empty string`);
    }
  }

  if (!Array.isArray(obj.keyPoints) || obj.keyPoints.length !== 5) {
    throw new ValidationError(`Idea ${index}: "keyPoints" must be an array of exactly 5 items`);
  }
  for (const [i, pt] of obj.keyPoints.entries()) {
    if (typeof pt !== "string" || pt.trim() === "") {
      throw new ValidationError(`Idea ${index}: keyPoints[${i}] must be a non-empty string`);
    }
  }

  if (!Array.isArray(obj.visualSuggestions) || obj.visualSuggestions.length < 1) {
    throw new ValidationError(`Idea ${index}: "visualSuggestions" must be a non-empty array`);
  }
  for (const [i, vs] of obj.visualSuggestions.entries()) {
    if (typeof vs !== "string" || vs.trim() === "") {
      throw new ValidationError(`Idea ${index}: visualSuggestions[${i}] must be a non-empty string`);
    }
  }

  return {
    id: (obj.id as string).trim(),
    title: (obj.title as string).trim(),
    hook: (obj.hook as string).trim(),
    keyPoints: obj.keyPoints.map((p: unknown) => (p as string).trim()) as YouTubeIdea["keyPoints"],
    visualSuggestions: obj.visualSuggestions.map((v: unknown) => (v as string).trim()),
    thumbnailText: (obj.thumbnailText as string).trim(),
    cta: (obj.cta as string).trim(),
  };
}

export function parseAndValidate(raw: string): GenerateResponse {
  let parsed: unknown;

  // Strip potential markdown code fences the model might emit despite instructions
  const cleaned = raw
    .replace(/^```(?:json)?\n?/m, "")
    .replace(/\n?```$/m, "")
    .trim();

  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new ValidationError("Model returned non-JSON content");
  }

  if (typeof parsed !== "object" || parsed === null || !Array.isArray((parsed as Record<string, unknown>).ideas)) {
    throw new ValidationError('Response missing "ideas" array');
  }

  const rawIdeas = (parsed as { ideas: unknown[] }).ideas;

  if (rawIdeas.length < 1) {
    throw new ValidationError("Response contains zero ideas");
  }

  const ideas = rawIdeas.map((raw, i) => validateIdea(raw, i + 1));

  return { ideas };
}
