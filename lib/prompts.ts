import type { GenerateRequest } from "./types";

export function buildSystemPrompt(): string {
  return `You are an expert YouTube content strategist with deep knowledge of viral video mechanics, SEO optimization, and audience psychology. You produce concise, high-quality, actionable content briefs.

RULES:
- Always respond with valid JSON only — no markdown, no prose, no code fences
- Every idea must be distinct and non-repetitive
- Titles must be compelling and clickable (under 70 chars)
- Hooks must create immediate curiosity or emotion in the first 5 seconds
- Key points must be substantive, not generic
- CTAs must be specific and action-oriented
- Thumbnail text must be punchy (1–5 words max)
- Visual suggestions must be specific and producible`;
}

export function buildUserPrompt({ genre, topic }: GenerateRequest): string {
  const topicClause = topic
    ? ` specifically about "${topic}"`
    : "";

  return `Generate exactly 10 unique YouTube video ideas for the "${genre}" genre${topicClause}.

Return a JSON object matching this exact schema — no extra keys, no missing keys:

{
  "ideas": [
    {
      "id": "1",
      "title": "string (max 70 chars, clickable)",
      "hook": "string (1–2 sentences, first 5 seconds of video)",
      "keyPoints": ["point1", "point2", "point3", "point4", "point5"],
      "visualSuggestions": ["suggestion1", "suggestion2", "suggestion3"],
      "thumbnailText": "string (1–5 bold words)",
      "cta": "string (specific, action-oriented call-to-action)"
    }
  ]
}

Requirements:
- Exactly 10 ideas in the array
- keyPoints must have exactly 5 items
- visualSuggestions must have exactly 3 items
- All strings must be non-empty
- id values: "1" through "10"`;
}
