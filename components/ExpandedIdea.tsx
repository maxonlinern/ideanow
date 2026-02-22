"use client";

import type { YouTubeIdea } from "@/lib/types";

interface ExpandedIdeaProps {
  idea: YouTubeIdea;
}

export default function ExpandedIdea({ idea }: ExpandedIdeaProps) {
  return (
    <div className="mt-5 grid grid-cols-1 gap-4 text-sm">
      {/* Hook */}
      <Section icon="🎣" label="Hook">
        <p className="text-gray-700 leading-relaxed">{idea.hook}</p>
      </Section>

      {/* 5 Key Points */}
      <Section icon="📋" label="5 Key Points">
        <ol className="space-y-2">
          {idea.keyPoints.map((point, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-purple-100 text-purple-700
                font-semibold text-xs flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              <span className="text-gray-700 leading-snug">{point}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* Visual Suggestions */}
      <Section icon="🎬" label="Visual Suggestions">
        <ul className="space-y-1.5">
          {idea.visualSuggestions.map((v, i) => (
            <li key={i} className="flex gap-2 text-gray-700">
              <span className="text-gray-300 select-none">▸</span>
              {v}
            </li>
          ))}
        </ul>
      </Section>

      {/* Thumbnail Text + CTA — side by side on wider screens */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Section icon="🖼️" label="Thumbnail Text">
          <p className="font-black text-gray-900 text-xl tracking-tight uppercase leading-none">
            {idea.thumbnailText}
          </p>
        </Section>

        <Section icon="📣" label="Optimized CTA">
          <p className="text-gray-700 leading-relaxed">{idea.cta}</p>
        </Section>
      </div>
    </div>
  );
}

function Section({
  icon,
  label,
  children,
}: {
  icon: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl bg-gray-50 px-4 py-4">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2.5 flex items-center gap-1.5">
        <span>{icon}</span>
        {label}
      </p>
      {children}
    </div>
  );
}
