import { describe, expect, it } from "vitest";
import { industryBrainLink, industryBrainPrefill } from "./industry-brain";

describe("industry handoff to the Brain", () => {
  it("preserves the chosen industry, including Swedish characters and ampersands", () => {
    const industry = "Fastighetsskötsel & utemiljö";
    const url = new URL(industryBrainLink(industry), "https://traivo.se");
    expect(url.pathname).toBe("/hjarna");
    expect(url.hash).toBe("#brain-input");
    expect(industryBrainPrefill(url.search, "sv")).toBe("Vi arbetar inom Fastighetsskötsel & utemiljö. ");
  });

  it("prefills English visits in English", () => {
    expect(industryBrainPrefill("?industry=Waste%2C+recycling+%26+sanitation", "en"))
      .toBe("We work in Waste, recycling & sanitation. ");
  });

  it("leaves ordinary Brain visits blank", () => {
    expect(industryBrainPrefill("", "sv")).toBe("");
    expect(industryBrainPrefill("?industry=", "sv")).toBe("");
  });

  it("rejects oversized industry parameters", () => {
    expect(industryBrainPrefill(`?industry=${"x".repeat(201)}`, "sv")).toBe("");
  });
});