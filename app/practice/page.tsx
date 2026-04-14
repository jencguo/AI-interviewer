"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QuestionCategory, AnswerMode, GeneratedQuestion, GeneratedFeedback } from "@/lib/types";
import QuestionSetup from "@/components/QuestionSetup";
import QuestionDisplay from "@/components/QuestionDisplay";
import AnswerInput from "@/components/AnswerInput";
import FeedbackDisplay from "@/components/FeedbackDisplay";

type View = "setup" | "answering" | "feedback";

export default function PracticePage() {
  const router = useRouter();
  const [view, setView] = useState<View>("setup");
  const [question, setQuestion] = useState<GeneratedQuestion | null>(null);
  const [category, setCategory] = useState<QuestionCategory>("behavioral");
  const [feedback, setFeedback] = useState<GeneratedFeedback | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleQuestionGenerated(q: GeneratedQuestion, cat: QuestionCategory) {
    setQuestion(q);
    setCategory(cat);
    setView("answering");
  }

  async function handleAnswerSubmit(answer: string, mode: AnswerMode) {
    if (!question) return;
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/generate-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: question.question,
          answer,
          category,
          answerMode: mode,
        }),
      });
      if (!res.ok) throw new Error("Failed to generate feedback");
      const data = await res.json();
      setFeedback(data);
      setView("feedback");
    } catch {
      alert("Something went wrong generating feedback. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleNewQuestion() {
    setQuestion(null);
    setFeedback(null);
    setView("setup");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-gray-900 hover:text-indigo-600 transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span className="font-semibold text-sm">Interview Prep AI</span>
          </button>
          {view !== "setup" && (
            <button
              onClick={handleNewQuestion}
              className="text-sm text-indigo-600 hover:text-indigo-700 font-medium cursor-pointer"
            >
              New Question
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-6 py-8 space-y-6">
        {view === "setup" && (
          <QuestionSetup onQuestionGenerated={handleQuestionGenerated} />
        )}

        {view === "answering" && question && (
          <>
            <QuestionDisplay question={question} />
            <AnswerInput
              question={question.question}
              category={category}
              onSubmit={handleAnswerSubmit}
              isSubmitting={isSubmitting}
            />
          </>
        )}

        {view === "feedback" && feedback && question && (
          <FeedbackDisplay
            feedback={feedback}
            question={question.question}
            category={category}
            onNewQuestion={handleNewQuestion}
          />
        )}
      </main>
    </div>
  );
}
