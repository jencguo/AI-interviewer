import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export const MODEL = "claude-sonnet-4-6";
export default client;
