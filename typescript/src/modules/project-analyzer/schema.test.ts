
import { describe, it, expect } from "vitest";
import { projectDescriptionSchema } from "./schema.js";

describe("projectDescriptionSchema", () => {
  it("accepts a valid project description", () => {
    const result = projectDescriptionSchema.safeParse(
      "Build a task management application for small teams.",
    );

    expect(result.success).toBe(true);
  });

  it("rejects an empty description", () => {
    const result = projectDescriptionSchema.safeParse("");

    expect(result.success).toBe(false);
  });

  it("rejects a description containing only whitespace", () => {
    const result = projectDescriptionSchema.safeParse("     ");

    expect(result.success).toBe(false);
  });

  it("rejects descriptions shorter than 20 characters", () => {
    const result = projectDescriptionSchema.safeParse("Short description");

    expect(result.success).toBe(false);
  });

  it("rejects descriptions longer than 10,000 characters", () => {
    const result = projectDescriptionSchema.safeParse(
      "a".repeat(10_001),
    );

    expect(result.success).toBe(false);
  });

  it("trims whitespace from valid descriptions", () => {
    const result = projectDescriptionSchema.safeParse(
      "   Build a task management application.   ",
    );

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data).toBe(
        "Build a task management application.",
      );
    }
  });
});
