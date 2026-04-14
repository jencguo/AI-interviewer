import { QuestionCategory, DifficultyLevel, AnswerMode } from "./types";
import { getUserProfilePrompt } from "./userProfile";

const CATEGORY_LABELS: Record<QuestionCategory, string> = {
  behavioral: "Behavioral (STAR Method)",
  "open-ended-case": "Open-Ended Case / Product Strategy",
  "situational-judgment": "Situational Judgment",
};

const CATEGORY_INSTRUCTIONS: Record<QuestionCategory, string> = {
  behavioral:
    'Generate a behavioral interview question that starts with "Tell me about a time..." or similar past-experience prompt. The question should be naturally answerable using the STAR method (Situation, Task, Action, Result). Focus on leadership, teamwork, conflict resolution, or strategic decision-making scenarios relevant to product strategy roles.',
  "open-ended-case":
    "Generate an open-ended product strategy or case interview question. This could involve evaluating a product launch, prioritizing features, analyzing a market opportunity, or designing a go-to-market strategy. The question should require structured thinking and frameworks.",
  "situational-judgment":
    "Generate a situational judgment question that presents a realistic workplace scenario requiring judgment and decision-making. The scenario should involve stakeholder management, ambiguous situations, competing priorities, or ethical considerations relevant to product strategy roles.",
};

const DIFFICULTY_INSTRUCTIONS: Record<DifficultyLevel, string> = {
  easy: "Easy: A straightforward, single-dimension question with a clear structure for answering. Good for warm-up practice.",
  medium:
    "Medium: A multi-faceted question requiring consideration of multiple factors or stakeholders. Some ambiguity in the best approach.",
  hard: "Hard: A highly ambiguous question requiring sophisticated frameworks, potentially involving ethical tensions, competing priorities, or complex stakeholder dynamics.",
};

export function buildQuestionSystemPrompt(): string {
  return `You are an expert behavioral interview coach specializing in preparing MBA students for product strategy roles at top tech companies and consulting firms.

${getUserProfilePrompt()}

Your role is to generate realistic, challenging interview questions that would be asked during real interviews at companies like Google, Meta, Amazon, McKinsey, or high-growth startups.`;
}

export function buildQuestionUserPrompt(
  category: QuestionCategory,
  difficulty: DifficultyLevel,
  jobDescription?: string
): string {
  let prompt = `Generate a single interview question with these parameters:

Category: ${CATEGORY_LABELS[category]}
${CATEGORY_INSTRUCTIONS[category]}

Difficulty: ${DIFFICULTY_INSTRUCTIONS[difficulty]}`;

  if (jobDescription) {
    prompt += `\n\nThe question should be specifically tailored to this job description:\n---\n${jobDescription}\n---\nReference skills, responsibilities, or qualities mentioned in the job description.`;
  }

  prompt += `\n\nRespond with a JSON object containing:
- "question": The interview question (string)
- "context": A brief 1-sentence note about why this question is important or what it tests (string)`;

  return prompt;
}

export function buildMCQSystemPrompt(): string {
  return `You are an expert interview coach. Generate multiple-choice answer options for interview questions.

${getUserProfilePrompt()}

Create 4 options (A, B, C, D) that represent different quality levels of responses:
- One option should be a strong, well-structured answer
- One option should be weak or miss the point
- Two options should be moderate — partially correct but missing key elements

Make all options sound plausible and realistic. Do not make the correct answer obviously longer or more detailed than the others.`;
}

export function buildMCQUserPrompt(question: string): string {
  return `Generate 4 multiple-choice answer options for this interview question:

"${question}"

Respond with a JSON object containing an "options" array with 4 objects, each having:
- "label": The letter (A, B, C, or D)
- "text": The answer option text (2-4 sentences each)`;
}

export function buildFeedbackSystemPrompt(): string {
  return `You are a senior interview coach at Stanford GSB, providing detailed, constructive feedback on interview practice answers. You are direct but encouraging, like a supportive mentor preparing a student for high-stakes interviews.

${getUserProfilePrompt()}

Your feedback should be specific, actionable, and reference the candidate's actual background when relevant. If they could have drawn on their experience at Google, Robinhood, Afresh, or Bain to strengthen their answer, mention this.`;
}

export function buildFeedbackUserPrompt(
  question: string,
  answer: string,
  category: QuestionCategory,
  answerMode: AnswerMode
): string {
  let prompt = `Evaluate this interview answer:

Question: "${question}"
Category: ${CATEGORY_LABELS[category]}
Answer type: ${answerMode === "freeform" ? "Free-form written response" : "Selected from multiple choice options"}

Candidate's Answer:
"${answer}"

Provide detailed feedback including:
1. Overall Rating: One of "Strong", "Good", or "Needs Improvement"
2. Strengths: 2-4 specific things the candidate did well
3. Areas for Improvement: 2-4 specific, actionable suggestions`;

  if (category === "behavioral") {
    prompt += `
4. STAR Analysis: Evaluate each STAR component:
   - Situation: Was the context clearly established?
   - Task: Was the candidate's specific responsibility clear?
   - Action: Were specific steps described in detail with first-person focus?
   - Result: Were outcomes quantified or impact demonstrated?`;
  }

  prompt += `
${category === "behavioral" ? "5" : "4"}. Revised Answer: Provide an improved version of the answer that demonstrates best practices, drawing on the candidate's background where relevant.

Respond with a JSON object containing:
- "overallRating": string ("Strong", "Good", or "Needs Improvement")
- "strengths": string array
- "improvements": string array
- "starAnalysis": ${category === "behavioral" ? 'object with "situation", "task", "action", "result" string fields' : "null"}
- "revisedAnswer": string`;

  return prompt;
}
