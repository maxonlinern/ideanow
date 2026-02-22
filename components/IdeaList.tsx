"use client";

import type { YouTubeIdea } from "@/lib/types";
import IdeaCard from "./IdeaCard";

interface IdeaListProps {
  ideas: YouTubeIdea[];
  genre: string;
  topic?: string;
}

export default function IdeaList({ ideas, genre, topic }: IdeaListProps) {
  return (
    <section className="w-full max-w-2xl mx-auto">
      {/* Results header */}
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            {ideas.length} ideas generated
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {genre}{topic ? ` · ${topic}` : ""}
          </p>
        </div>
        <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
          Click any idea to expand ↓
        </span>
      </div>

      {/* Cards */}
      <div className="space-y-3">
        {ideas.map((idea, i) => (
          <IdeaCard key={idea.id} idea={idea} index={i} />
        ))}
      </div>
    </section>
  );
}
