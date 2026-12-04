
import { describe, it, expect } from "vitest";

describe("AI Comparator Basic Tests", () => {
  it("should correctly compare two numbers", () => {
    const firstValue = 10;
    const secondValue = 20;

   expect(firstValue).toBeGreaterThan(secondValue);
  });

  it("should check that the application name is correct", () => {
    const appName = "AI Comparator";

    expect(appName).toBe("AI Comparator");
  });
});
