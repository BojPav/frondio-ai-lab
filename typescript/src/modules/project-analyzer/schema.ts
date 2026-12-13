import { z } from "zod";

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