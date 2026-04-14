import client, { MODEL } from "@/lib/anthropic";
import { buildFeedbackSystemPrompt, buildFeedbackUserPrompt } from "@/lib/prompts";
import { QuestionCategory, AnswerMode } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { question, answer, category, answerMode } = body as {
      question: string;
      answer: string;
      category: QuestionCategory;
      answerMode: AnswerMode;
    };

    if (!question || !answer || !category || !answerMode) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 4096,
      system: buildFeedbackSystemPrompt(),
      messages: [
        {
          role: "user",
          content: buildFeedbackUserPrompt(question, answer, category, answerMode),
        },
      ],
    });

    const textBlock = response.content.find((block) => block.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      return Response.json({ error: "No response generated" }, { status: 500 });
    }

    const jsonMatch = textBlock.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return Response.json({ error: "Invalid response format" }, { status: 500 });
    }

    const result = JSON.parse(jsonMatch[0]);
    return Response.json(result);
  } catch (error) {
    console.error("Feedback generation error:", error);
    return Response.json({ error: "Failed to generate feedback" }, { status: 500 });
  }
}
