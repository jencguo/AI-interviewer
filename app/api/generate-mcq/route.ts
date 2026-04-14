import client, { MODEL } from "@/lib/anthropic";
import { buildMCQSystemPrompt, buildMCQUserPrompt } from "@/lib/prompts";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { question } = body as { question: string };

    if (!question) {
      return Response.json({ error: "Missing question" }, { status: 400 });
    }

    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 2048,
      system: buildMCQSystemPrompt(),
      messages: [
        {
          role: "user",
          content: buildMCQUserPrompt(question),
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
    console.error("MCQ generation error:", error);
    return Response.json({ error: "Failed to generate options" }, { status: 500 });
  }
}
