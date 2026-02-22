"use client";

import { useState, useCallback } from "react";
import type { AppStatus, YouTubeIdea } from "@/lib/types";
import IdeaForm from "@/components/IdeaForm";
import IdeaList from "@/components/IdeaList";

export default function HomePage() {
  const [status, setStatus] = useState<AppStatus>({ kind: "idle" });
  // Remember last successful query for the results header
  const [lastQuery, setLastQuery] = useState<{ genre: string; topic?: string } | null>(null);

  const generate = useCallback(async (genre: string, topic: string) => {
    setStatus({ kind: "loading" });

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ genre, topic: topic || undefined }),
      });

      const data = await res.json();

      if (!res.ok) {
        const msg = (data as { error?: string }).error ?? "Something went wrong.";
        setStatus({ kind: "error", message: msg });
        return;
      }

      const ideas = (data as { ideas: YouTubeIdea[] }).ideas;
      setLastQuery({ genre, topic: topic || undefined });
      setStatus({ kind: "success", ideas });
    } catch {
      setStatus({
        kind: "error",
        message: "Network error — check your connection and try again.",
      });
    }
  }, []);

  const reset = () => {
    setStatus({ kind: "idle" });
    setLastQuery(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-purple-100 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={reset} className="flex items-center gap-2 group">
            <span className="text-2xl">✦</span>
            <span className="font-black text-gray-900 text-lg tracking-tight group-hover:text-purple-600 transition">
              IdeaNow<span className="text-purple-500">!</span>
            </span>
          </button>
          <span className="text-xs text-gray-400 hidden sm:block">
            Powered by Claude · Structured ideas, instantly
          </span>
        </div>
      </header>

      <main className="flex-1 flex flex-col px-4 py-10 sm:py-16">
        {/* Hero — only shown when idle or error */}
        {(status.kind === "idle" || status.kind === "error") && (
          <div className="max-w-2xl mx-auto w-full mb-10 text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-600 text-xs font-semibold
              px-3 py-1.5 rounded-full mb-5 border border-purple-100">
              ✦ AI-powered YouTube content planner
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-900 mb-4 leading-tight">
              Stop guessing.
              <br />
              <span className="text-purple-600">Start creating.</span>
            </h1>
            <p className="text-gray-500 text-base max-w-md mx-auto leading-relaxed">
              Enter a genre, add an optional topic, and get&nbsp;10 fully structured
              YouTube video ideas — complete with hooks, key points, visuals, and CTAs.
            </p>
          </div>
        )}

        {/* Form */}
        {(status.kind === "idle" || status.kind === "error" || status.kind === "loading") && (
          <div className="animate-fade-in">
            <IdeaForm onSubmit={generate} loading={status.kind === "loading"} />
          </div>
        )}

        {/* Error */}
        {status.kind === "error" && (
          <div className="max-w-xl mx-auto w-full mt-6 animate-fade-in">
            <div className="bg-red-50 border border-red-200 rounded-xl px-5 py-4 flex items-start gap-3">
              <span className="text-red-400 text-lg mt-0.5">⚠</span>
              <div>
                <p className="text-sm font-semibold text-red-700">Generation failed</p>
                <p className="text-sm text-red-600 mt-0.5">{status.message}</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading skeleton */}
        {status.kind === "loading" && (
          <div className="max-w-2xl mx-auto w-full mt-10 space-y-3 animate-fade-in">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-20 rounded-2xl bg-white border border-gray-100 animate-pulse"
                style={{ animationDelay: `${i * 80}ms` }}
              />
            ))}
          </div>
        )}

        {/* Results */}
        {status.kind === "success" && (
          <div className="animate-fade-in">
            <div className="max-w-2xl mx-auto w-full mb-6 flex justify-center">
              <button
                onClick={reset}
                className="text-sm text-purple-600 hover:text-purple-800 font-medium
                  flex items-center gap-1.5 transition"
              >
                ← Generate new ideas
              </button>
            </div>
            <IdeaList
              ideas={status.ideas}
              genre={lastQuery?.genre ?? ""}
              topic={lastQuery?.topic}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-6 text-center">
        <p className="text-xs text-gray-400">
          IdeaNow! · Built with Next.js + Claude ·{" "}
          <span className="text-purple-400">ideas at the speed of thought</span>
        </p>
      </footer>
    </div>
  );
}
