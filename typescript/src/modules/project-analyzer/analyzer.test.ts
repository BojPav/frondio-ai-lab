import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockParse } = vi.hoisted(() => ({
  mockParse: vi.fn(),
}));

vi.mock("../../config/env.js", () => ({
  env: {
    openaiModel: "test-model",
  },
  openai: {
    responses: {
      parse: mockParse,
    },
  },
}));

import { analyzeProject } from "./analyzer.js";

describe("analyzeProject", () => {
    beforeEach(() => {
      mockParse.mockReset();
    });
    it("calls the OpenAI API with a valid project description", async () => {
      mockParse.mockResolvedValue({
        status: "completed",
        output_parsed: {
          projectName: "Task Manager",
          summary: "Task management application",
          requirements: ["Authentication"],
          tasks: [],
          risks: [],
          estimatedComplexity: "medium",
        },
      } as never);
  
      const result = await analyzeProject(
        "Build a task management application for small teams.",
      );
  
      expect(result.projectName).toBe("Task Manager");
      expect(mockParse).toHaveBeenCalledOnce();
    });

    it("rejects an invalid project description without calling OpenAI", async () => {
        await expect(analyzeProject("   ")).rejects.toThrow();
      
        expect(mockParse).not.toHaveBeenCalled();
    });

    it("throws an error when the OpenAI API call fails", async () => {
    mockParse.mockRejectedValue(new Error("OpenAI API unavailable"));
    
    await expect(
        analyzeProject("Build a task management application for small teams."),
    ).rejects.toThrow("OpenAI API unavailable");
    
    expect(mockParse).toHaveBeenCalledOnce();
    });  
  });