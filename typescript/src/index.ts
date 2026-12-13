import dotenv from "dotenv";
import OpenAI from "openai";

// Load .env from the repository root
dotenv.config({ path: "../.env" });

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error("OPENAI_API_KEY is missing. Check your .env file.");
}

const openai = new OpenAI({ apiKey });

async function main() {
  const response = await openai.responses.create({
    model: process.env.OPENAI_MODEL ?? "gpt-6.2-sol",
    input: "Hello! Introduce yourself in one short sentence.",
  });

  console.log(response.output_text);
}

main().catch(console.error);