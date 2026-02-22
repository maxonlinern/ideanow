"use client";

import { useState, FormEvent } from "react";

interface IdeaFormProps {
  onSubmit: (genre: string, topic: string) => void;
  loading: boolean;
}

const GENRE_SUGGESTIONS = [
  "Finance", "Tech", "Fitness", "Gaming", "Cooking",
  "Travel", "Education", "Comedy", "Productivity", "Music",
];

export default function IdeaForm({ onSubmit, loading }: IdeaFormProps) {
  const [genre, setGenre] = useState("");
  const [topic, setTopic] = useState("");
  const [genreError, setGenreError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!genre.trim()) {
      setGenreError("Genre is required.");
      return;
    }
    setGenreError("");
    onSubmit(genre.trim(), topic.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto space-y-5">
      {/* Genre */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Genre <span className="text-purple-500">*</span>
        </label>
        <input
          type="text"
          value={genre}
          onChange={(e) => {
            setGenre(e.target.value);
            if (e.target.value.trim()) setGenreError("");
          }}
          placeholder="e.g. Finance, Gaming, Fitness…"
          maxLength={100}
          className={`w-full px-4 py-3 rounded-xl border bg-white text-gray-900 text-sm
            placeholder:text-gray-400 outline-none transition
            focus:ring-2 focus:ring-purple-400 focus:border-transparent
            ${genreError ? "border-red-400" : "border-gray-200"}`}
          disabled={loading}
        />
        {genreError && (
          <p className="mt-1.5 text-xs text-red-500">{genreError}</p>
        )}

        {/* Genre chips */}
        <div className="flex flex-wrap gap-2 mt-3">
          {GENRE_SUGGESTIONS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                setGenre(g);
                setGenreError("");
              }}
              className={`px-3 py-1 rounded-full text-xs font-medium transition
                ${genre === g
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-purple-100 hover:text-purple-700"
                }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Topic (optional) */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Topic{" "}
          <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Narrow down — e.g. 'passive income for beginners'"
          maxLength={200}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900
            text-sm placeholder:text-gray-400 outline-none transition
            focus:ring-2 focus:ring-purple-400 focus:border-transparent"
          disabled={loading}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300
          text-white font-semibold text-sm transition flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Spinner />
            Generating ideas…
          </>
        ) : (
          "Generate 10 Ideas ✦"
        )}
      </button>
    </form>
  );
}

function Spinner() {
  return (
    <svg
      className="animate-spin h-4 w-4 text-white"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v8H4z"
      />
    </svg>
  );
}
