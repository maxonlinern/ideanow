// ─── Domain types ──────────────────────────────────────────────────────────

export interface YouTubeIdea {
  id: string;
  title: string;
  hook: string;
  keyPoints: [string, string, string, string, string]; // exactly 5
  visualSuggestions: string[];
  thumbnailText: string;
  cta: string;
}

// ─── API contracts ─────────────────────────────────────────────────────────

export interface GenerateRequest {
  genre: string;   // required
  topic?: string;  // optional refinement
}

export interface GenerateResponse {
  ideas: YouTubeIdea[];
}

export interface ApiError {
  error: string;
  code: "INVALID_INPUT" | "GENERATION_FAILED" | "PARSE_FAILED" | "RATE_LIMITED";
}

// ─── UI state ──────────────────────────────────────────────────────────────

export type AppStatus =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success"; ideas: YouTubeIdea[] }
  | { kind: "error"; message: string };
