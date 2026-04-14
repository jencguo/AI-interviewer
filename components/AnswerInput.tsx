"use client";

import { useState } from "react";
import { QuestionCategory, AnswerMode, MCQOption } from "@/lib/types";
import LoadingSpinner from "./LoadingSpinner";

interface Props {
  question: string;
  category: QuestionCategory;
  onSubmit: (answer: string, mode: AnswerMode) => void;
  isSubmitting: boolean;
}

export default function AnswerInput({ question, category, onSubmit, isSubmitting }: Props) {
  const [mode, setMode] = useState<AnswerMode>("freeform");
  const [freeformAnswer, setFreeformAnswer] = useState("");
  const [selectedMCQ, setSelectedMCQ] = useState<string | null>(null);
  const [mcqOptions, setMcqOptions] = useState<MCQOption[] | null>(null);
  const [loadingMCQ, setLoadingMCQ] = useState(false);

  async function loadMCQOptions() {
    if (mcqOptions) return;
    setLoadingMCQ(true);
    try {
      const res = await fetch("/api/generate-mcq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      if (!res.ok) throw new Error("Failed to generate options");
      const data = await res.json();
      setMcqOptions(data.options);
    } catch {
      setMcqOptions([]);
    } finally {
      setLoadingMCQ(false);
    }
  }

  function handleModeSwitch(newMode: AnswerMode) {
    setMode(newMode);
    if (newMode === "mcq" && !mcqOptions) {
      loadMCQOptions();
    }
  }

  function handleSubmit() {
    if (mode === "freeform" && freeformAnswer.trim()) {
      onSubmit(freeformAnswer.trim(), "freeform");
    } else if (mode === "mcq" && selectedMCQ) {
      const selected = mcqOptions?.find((o) => o.label === selectedMCQ);
      if (selected) {
        onSubmit(`${selected.label}: ${selected.text}`, "mcq");
      }
    }
  }

  const canSubmit =
    (mode === "freeform" && freeformAnswer.trim().length > 0) ||
    (mode === "mcq" && selectedMCQ !== null);

  if (isSubmitting) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <LoadingSpinner message="Analyzing your answer..." />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
      {/* Mode Toggle */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => handleModeSwitch("freeform")}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all cursor-pointer ${
            mode === "freeform"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Write Your Answer
        </button>
        <button
          onClick={() => handleModeSwitch("mcq")}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all cursor-pointer ${
            mode === "mcq"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Multiple Choice
        </button>
      </div>

      {/* Freeform Mode */}
      {mode === "freeform" && (
        <div className="space-y-3">
          {category === "behavioral" && (
            <div className="flex items-center gap-2 text-xs text-indigo-600 bg-indigo-50 px-3 py-2 rounded-lg">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Tip: Structure your answer using STAR — Situation, Task, Action, Result
            </div>
          )}
          <textarea
            value={freeformAnswer}
            onChange={(e) => setFreeformAnswer(e.target.value)}
            placeholder="Type your answer here..."
            className="w-full h-48 px-4 py-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-y"
          />
          <div className="text-xs text-gray-400 text-right">
            {freeformAnswer.length} characters
          </div>
        </div>
      )}

      {/* MCQ Mode */}
      {mode === "mcq" && (
        <div className="space-y-3">
          {loadingMCQ ? (
            <LoadingSpinner message="Generating answer options..." />
          ) : mcqOptions && mcqOptions.length > 0 ? (
            mcqOptions.map((option) => (
              <button
                key={option.label}
                onClick={() => setSelectedMCQ(option.label)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  selectedMCQ === option.label
                    ? "border-indigo-500 bg-indigo-50"
                    : "border-gray-100 hover:border-gray-200"
                }`}
              >
                <span className={`font-semibold text-sm ${selectedMCQ === option.label ? "text-indigo-700" : "text-gray-700"}`}>
                  {option.label}.
                </span>{" "}
                <span className="text-sm text-gray-700">{option.text}</span>
              </button>
            ))
          ) : (
            <p className="text-sm text-gray-500 text-center py-4">
              Unable to generate options. Please try the freeform mode.
            </p>
          )}
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={!canSubmit}
        className={`w-full font-medium py-3 rounded-xl transition-colors cursor-pointer ${
          canSubmit
            ? "bg-indigo-600 hover:bg-indigo-500 text-white"
            : "bg-gray-100 text-gray-400 cursor-not-allowed"
        }`}
      >
        Submit Answer
      </button>
    </div>
  );
}
