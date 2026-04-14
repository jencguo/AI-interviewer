"use client";

import { GeneratedFeedback, QuestionCategory } from "@/lib/types";

interface Props {
  feedback: GeneratedFeedback;
  question: string;
  category: QuestionCategory;
  onNewQuestion: () => void;
}

const RATING_STYLES: Record<string, string> = {
  Strong: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Good: "bg-amber-100 text-amber-800 border-amber-200",
  "Needs Improvement": "bg-red-100 text-red-800 border-red-200",
};

export default function FeedbackDisplay({ feedback, question, category, onNewQuestion }: Props) {
  const ratingStyle = RATING_STYLES[feedback.overallRating] || RATING_STYLES["Good"];

  return (
    <div className="space-y-6">
      {/* Question Recap */}
      <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">Question</p>
        <p className="text-sm text-gray-700">{question}</p>
      </div>

      {/* Overall Rating */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        <p className="text-sm text-gray-500 mb-3">Overall Rating</p>
        <span className={`inline-block px-6 py-2 rounded-full text-lg font-semibold border ${ratingStyle}`}>
          {feedback.overallRating}
        </span>
      </div>

      {/* Strengths */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900">Strengths</h3>
        </div>
        <ul className="space-y-3">
          {feedback.strengths.map((s, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-5 h-5 bg-emerald-50 rounded-full flex items-center justify-center mt-0.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
              </span>
              <span className="text-sm text-gray-700">{s}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Areas for Improvement */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900">Areas for Improvement</h3>
        </div>
        <ul className="space-y-3">
          {feedback.improvements.map((imp, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-5 h-5 bg-amber-50 rounded-full flex items-center justify-center mt-0.5">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
              </span>
              <span className="text-sm text-gray-700">{imp}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* STAR Analysis (behavioral only) */}
      {category === "behavioral" && feedback.starAnalysis && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900">STAR Framework Analysis</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(["situation", "task", "action", "result"] as const).map((key) => (
              <div key={key} className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-2">
                  {key}
                </p>
                <p className="text-sm text-gray-700">
                  {feedback.starAnalysis![key]}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Revised Answer */}
      {feedback.revisedAnswer && (
        <div className="bg-indigo-50 rounded-2xl border border-indigo-100 p-8">
          <h3 className="font-semibold text-indigo-900 mb-3">Suggested Improved Answer</h3>
          <p className="text-sm text-indigo-800 leading-relaxed whitespace-pre-line">
            {feedback.revisedAnswer}
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={onNewQuestion}
          className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-xl transition-colors cursor-pointer"
        >
          Practice Another Question
        </button>
      </div>
    </div>
  );
}
