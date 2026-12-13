import { z } from "zod";

export const projectDescriptionSchema = z
  .string()
  .trim()
  .min(20, "Project description must contain at least 20 characters.")
  .max(10_000, "Project description must not exceed 10,000 characters.");

export const projectAnalysisSchema = z.object({
  projectName: z.string(),
  summary: z.string(),
  requirements: z.array(z.string()),
  tasks: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      priority: z.enum(["low", "medium", "high"]),
    })
  ),
  risks: z.array(z.string()),
  estimatedComplexity: z.enum(["low", "medium", "high"]),
});