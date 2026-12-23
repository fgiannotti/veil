import { describe, expect, it } from "vitest";
import { normalizeSeedRole, normalizeSeedSeniority } from "../src/lib/seed-roles";

describe("normalizeSeedRole", () => {
  it("maps Sysarmy titles onto benchmark role ids", () => {
    expect(normalizeSeedRole("backend developer")).toBe("backend");
    expect(normalizeSeedRole("QA engineer")).toBe("qa");
    expect(normalizeSeedRole("engineering manager")).toBe("manager");
    expect(normalizeSeedRole("developer")).toBe("fullstack");
  });

  it("rejects unknown titles", () => {
    expect(normalizeSeedRole("astronaut")).toBeNull();
  });
});

describe("normalizeSeedSeniority", () => {
  it("accepts known seniorities", () => {
    expect(normalizeSeedSeniority("ssr")).toBe("ssr");
    expect(normalizeSeedSeniority("staff")).toBe("staff");
  });
});
