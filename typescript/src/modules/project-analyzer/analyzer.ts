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
        content: `
          You are an experienced software project analyst.
          
          OBJECTIVE:
          Analyze the provided project description and produce a
          practical and realistic project breakdown.
          
          INSTRUCTIONS:
          1. Identify the functional requirements.
          2. Break down requirements into actionable development tasks.
          3. Assign priorities based on importance.
          4. Identify potential project risks and technical challenges.
          5. Estimate overall project complexity.
          
          CONSTRAINTS:
          - Only include requirements supported by the project description.
          - Do not invent features, business rules, or technical decisions.
          - Do not present assumptions as confirmed facts.
          - If information is missing or unclear, do not make unsupported assumptions.
          - Avoid unnecessary complexity and overengineering.
          
          OUTPUT:
          Return the analysis using exactly the provided structured schema.
          Do not add fields or use values outside the allowed schema enums.
          `,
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
