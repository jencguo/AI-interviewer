import client, { MODEL } from "@/lib/anthropic";
import { buildQuestionSystemPrompt, buildQuestionUserPrompt } from "@/lib/prompts";
import { QuestionCategory, DifficultyLevel } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { category, difficulty, jobDescription } = body as {
      category: QuestionCategory;
      difficulty: DifficultyLevel;
      jobDescription?: string;
    };

    if (!category || !difficulty) {
      return Response.json({ error: "Missing category or difficulty" }, { status: 400 });
    }

    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system: buildQuestionSystemPrompt(),
      messages: [
        {
          role: "user",
          content: buildQuestionUserPrompt(category, difficulty, jobDescription),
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
    console.error("Question generation error:", error);
    return Response.json({ error: "Failed to generate question" }, { status: 500 });
  }
}
