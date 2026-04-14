export type QuestionCategory = "behavioral" | "open-ended-case" | "situational-judgment";
export type DifficultyLevel = "easy" | "medium" | "hard";
export type AnswerMode = "freeform" | "mcq";

export interface QuestionRequest {
  category: QuestionCategory;
  difficulty: DifficultyLevel;
  jobDescription?: string;
}

export interface GeneratedQuestion {
  question: string;
  context: string;
}

export interface MCQOption {
  label: string;
  text: string;
}

export interface FeedbackRequest {
  question: string;
  answer: string;
  category: QuestionCategory;
  answerMode: AnswerMode;
}

export interface GeneratedFeedback {
  overallRating: string;
  strengths: string[];
  improvements: string[];
  starAnalysis: {
    situation: string;
    task: string;
    action: string;
    result: string;
  } | null;
  revisedAnswer: string;
}
