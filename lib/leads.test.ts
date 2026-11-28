import { describe, expect, it } from "vitest";
import { buildSource, leadDocSchema, leadFormSchema } from "./leads";

const valid = {
  name: "Ada Test", email: "ada@example.com", company: "Example Co", projectType: "SaaS product or MVP",
  budget: "$25k–$75k", timeline: "1–3 months", message: "",
};

describe("leadFormSchema", () => {
  it("accepts a valid lead with empty optional message", () => {
    expect(leadFormSchema.safeParse(valid).success).toBe(true);
  });
  it.each([
    ["bad email", { email: "nope" }],
    ["empty name", { name: "  " }],
    ["unknown budget", { budget: "$1" }],
    ["long message", { message: "x".repeat(2001) }],
    ["filled honeypot", { website: "http://spam" }],
  ])("rejects %s", (_n, patch) => {
    expect(leadFormSchema.safeParse({ ...valid, ...patch }).success).toBe(false);
  });
  it("strips the honeypot key from stored docs", () => {
    const doc = leadDocSchema.parse({ ...valid, source: {} });
    expect(doc).not.toHaveProperty("website");
  });
});

describe("buildSource", () => {
  it("keeps UTM params and referrer host only", () => {
    expect(buildSource("?utm_source=g&utm_medium=cpc&x=1&email=a@b.c", "https://news.example.org/a/b?q=1")).toEqual({
      utm_source: "g", utm_medium: "cpc", referrer: "news.example.org",
    });
  });
  it("ignores a malformed referrer", () => {
    expect(buildSource("", "not a url")).toEqual({});
  });
});
