"use client";

import { useRouter } from "next/navigation";

export default function LandingHero() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white px-6">
      <div className="max-w-2xl text-center space-y-8">
        <div className="space-y-2">
          <p className="text-indigo-300 text-sm font-medium tracking-widest uppercase">
            Stanford GSB Interview Prep
          </p>
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            Interview Prep AI
          </h1>
          <p className="text-lg text-slate-300 mt-4 max-w-lg mx-auto">
            Practice behavioral, case, and situational interview questions with
            AI-powered feedback tailored to your background and target roles.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
            <div className="text-indigo-400 text-2xl mb-2">01</div>
            <h3 className="font-semibold text-sm">Behavioral &amp; STAR</h3>
            <p className="text-xs text-slate-400 mt-1">
              Practice with structured behavioral questions evaluated against the STAR framework.
            </p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
            <div className="text-indigo-400 text-2xl mb-2">02</div>
            <h3 className="font-semibold text-sm">Job-Tailored Questions</h3>
            <p className="text-xs text-slate-400 mt-1">
              Paste a job description and get questions specifically tailored to that role.
            </p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
            <div className="text-indigo-400 text-2xl mb-2">03</div>
            <h3 className="font-semibold text-sm">AI Feedback</h3>
            <p className="text-xs text-slate-400 mt-1">
              Get detailed strengths, improvements, and personalized coaching on every answer.
            </p>
          </div>
        </div>

        <button
          onClick={() => router.push("/practice")}
          className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white font-semibold px-8 py-3.5 rounded-full transition-all hover:shadow-lg hover:shadow-indigo-500/25 text-lg cursor-pointer"
        >
          Start Practice
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
