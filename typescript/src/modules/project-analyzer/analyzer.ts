import { projectDescriptionSchema } from "./schema.js";
import { zodTextFormat } from "openai/helpers/zod";
import { env, openai } from "../../config/env.js";
import { projectAnalysisSchema } from "./schema.js";
import type { ProjectAnalysis } from "../../types/project.js";

export async function analyzeProject(
  projectDescription: string,
): Promise<ProjectAnalysis> {
  const validatedDescription =
    projectDescriptionSchema.parse(projectDescription);
  const response = await openai.responses.parse({
    model: env.openaiModel,
    input: [
      {
        role: "system",
        content:
          "You are an experienced software project analyst. Analyze the project description and return a practical, realistic project breakdown. Do not invent requirements that are not supported by the description.",
      },
      {
        role: "user",
        content: validatedDescription,
      },
    ],
    text: {
      format: zodTextFormat(projectAnalysisSchema, "project_analysis"),
    },
  });

  if (response.status !== "completed") {
    throw new Error(
      `Project analysis failed: ${response.status}`,
    );
  }

  if (!response.output_parsed) {
    throw new Error("The model did not return a parsed project analysis.");
  }

  return response.output_parsed;
}
