"use client";

import { useState } from "react";
import type { YouTubeIdea } from "@/lib/types";
import ExpandedIdea from "./ExpandedIdea";

interface IdeaCardProps {
  idea: YouTubeIdea;
  index: number;
}

export default function IdeaCard({ idea, index }: IdeaCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md
        transition-shadow duration-200 overflow-hidden animate-fade-in"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Card header — always visible, clickable */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full text-left px-6 py-5 flex items-start gap-4 group"
        aria-expanded={expanded}
      >
        {/* Index badge */}
        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-50 text-purple-600
          font-bold text-sm flex items-center justify-center mt-0.5 group-hover:bg-purple-100 transition">
          {index + 1}
        </span>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-[15px] leading-snug">
            {idea.title}
          </h3>
          <p className="mt-1.5 text-xs text-gray-400 line-clamp-2">
            {idea.hook}
          </p>
        </div>

        {/* Chevron */}
        <ChevronIcon expanded={expanded} />
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="px-6 pb-6 border-t border-gray-50 animate-fade-in">
          <ExpandedIdea idea={idea} />
        </div>
      )}
    </article>
  );
}

function ChevronIcon({ expanded }: { expanded: boolean }) {
  return (
    <svg
      className={`flex-shrink-0 w-4 h-4 mt-1 text-gray-400 transition-transform duration-200
        ${expanded ? "rotate-180" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}
