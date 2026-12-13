import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config({ path: "../.env" });

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error("OPENAI_API_KEY is missing.");
}

export const env = {
  openaiModel: process.env.OPENAI_MODEL ?? "gpt-6.2-sol",
};

export const openai = new OpenAI({
  apiKey,
});