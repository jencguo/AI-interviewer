"use client";

import { useState } from "react";
import { QuestionCategory, DifficultyLevel, GeneratedQuestion } from "@/lib/types";
import LoadingSpinner from "./LoadingSpinner";

const CATEGORIES: { value: QuestionCategory; label: string; desc: string }[] = [
  { value: "behavioral", label: "Behavioral", desc: "STAR method questions" },
  { value: "open-ended-case", label: "Case / Strategy", desc: "Product & strategy cases" },
  { value: "situational-judgment", label: "Situational", desc: "Judgment scenarios" },
];

const DIFFICULTIES: { value: DifficultyLevel; label: string; color: string }[] = [
  { value: "easy", label: "Easy", color: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100" },
  { value: "medium", label: "Medium", color: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100" },
  { value: "hard", label: "Hard", color: "bg-red-50 text-red-700 border-red-200 hover:bg-red-100" },
];

interface Props {
  onQuestionGenerated: (question: GeneratedQuestion, category: QuestionCategory) => void;
}

export default function QuestionSetup({ onQuestionGenerated }: Props) {
  const [category, setCategory] = useState<QuestionCategory>("behavioral");
  const [difficulty, setDifficulty] = useState<DifficultyLevel>("medium");
  const [jobDescription, setJobDescription] = useState("");
  const [showJD, setShowJD] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          difficulty,
          jobDescription: showJD && jobDescription.trim() ? jobDescription.trim() : undefined,
        }),
      });
      if (!res.ok) throw new Error("Failed to generate question");
      const data = await res.json();
      onQuestionGenerated(data, category);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <LoadingSpinner message="Generating your question..." />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-1">Practice Setup</h2>
        <p className="text-sm text-gray-500">Choose your question type and difficulty level.</p>
      </div>

      {/* Category Selection */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-700">Question Type</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                category === cat.value
                  ? "border-indigo-500 bg-indigo-50"
                  : "border-gray-100 hover:border-gray-200"
              }`}
            >
              <div className={`font-medium text-sm ${category === cat.value ? "text-indigo-700" : "text-gray-900"}`}>
                {cat.label}
              </div>
              <div className="text-xs text-gray-500 mt-0.5">{cat.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty Selection */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-700">Difficulty</label>
        <div className="flex gap-3">
          {DIFFICULTIES.map((diff) => (
            <button
              key={diff.value}
              onClick={() => setDifficulty(diff.value)}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition-all cursor-pointer ${
                difficulty === diff.value
                  ? diff.color + " ring-2 ring-offset-1 ring-current"
                  : "bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100"
              }`}
            >
              {diff.label}
            </button>
          ))}
        </div>
      </div>

      {/* Job Description Toggle */}
      <div className="space-y-3">
        <button
          onClick={() => setShowJD(!showJD)}
          className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer"
        >
          <svg
            className={`w-4 h-4 transition-transform ${showJD ? "rotate-90" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          Job Description Mode
        </button>
        {showJD && (
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description text here to get role-tailored questions..."
            className="w-full h-32 px-4 py-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-y"
          />
        )}
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg">{error}</p>
      )}

      <button
        onClick={handleGenerate}
        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-xl transition-colors cursor-pointer"
      >
        Generate Question
      </button>
    </div>
  );
}
