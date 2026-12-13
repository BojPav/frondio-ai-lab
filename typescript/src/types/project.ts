import { z } from "zod";
import { projectAnalysisSchema } from "../modules/project-analyzer/schema.js";

export type ProjectAnalysis = z.infer<typeof projectAnalysisSchema>;