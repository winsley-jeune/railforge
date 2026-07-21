import { describe, it, expect } from "vitest";
import { computeBom } from "./pricing";
import type { RailingConfig } from "./config";

describe("computeBom", () => {
  it("prices a basic surface-mounted run", () => {
    // Arrange
    const config: RailingConfig = {
      lengthFt: 20,
      posts: 6,
      cableDiameter: "1/8",
      mount: "surface",
      fittingKind: "swageless",
    };


    // Act
    const bom = computeBom(config);

    // Assert — the exact numbers you hand-traced
    expect(bom.subTotalUsd).toBe(763.5);
    expect(bom.taxUsd).toBe(53.45);
    expect(bom.totalUsd).toBe(816.95);
    expect(bom.lines).toHaveLength(3); // cable, posts, fittings — NO fascia
  });
});



describe("checking the Mount", () => {
  it("adds a fascia bracket line for fascia mounts", () => {
    // Arrange
    const config: RailingConfig = {
      lengthFt: 20,
      posts: 6,
      cableDiameter: "1/8",
      mount: "fascia",
      fittingKind: "swageless",
    };


    // Act
    const bom = computeBom(config);

    // Assert — the exact numbers you hand-traced
   expect(bom.lines.some(l => l.label === "Fascia brackets")).toBe(true)
  });
});

describe("validation", () => {
  it("rejects a config with too few posts", () => {
    const bad = {
      lengthFt: 20,
      posts: 1,            // ← below our .min(2) rule
      cableDiameter: "1/8",
      mount: "surface",
      fittingKind: "swageless",
    } as RailingConfig;    // cast to force this past the compiler on purpose

    expect(() => computeBom(bad)).toThrow();
  });
});

