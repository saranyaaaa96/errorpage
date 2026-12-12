import { describe, expect, it } from "vitest";
import {
  DATASET_A_ITEMS,
  DATASET_B_ITEMS,
  EMPTY_DATASET,
  INVALID_DATASET_EXAMPLES,
} from "../data/mockDatasets";
import { validateDataset } from "../utils/validateDataset";

describe("validateDataset", () => {
  it("accepts valid Dataset A records", () => {
    const result = validateDataset(DATASET_A_ITEMS);
    expect(result.valid).toBe(true);
    if (result.valid) {
      expect(result.items).toHaveLength(3);
      expect(result.items[0]?.id).toBe("A-001");
    }
  });

  it("accepts valid Dataset B records", () => {
    const result = validateDataset(DATASET_B_ITEMS);
    expect(result.valid).toBe(true);
    if (result.valid) {
      expect(result.items).toHaveLength(3);
      expect(result.items[0]?.id).toBe("B-001");
    }
  });

  it("accepts an empty array as valid empty data", () => {
    const result = validateDataset(EMPTY_DATASET);
    expect(result).toEqual({ valid: true, items: [] });
  });

  it("rejects null and undefined safely", () => {
    const nullResult = validateDataset(INVALID_DATASET_EXAMPLES.nullValue);
    const undefinedResult = validateDataset(undefined);

    expect(nullResult.valid).toBe(false);
    expect(undefinedResult.valid).toBe(false);
  });

  it("rejects non-array inputs safely", () => {
    const objectResult = validateDataset(INVALID_DATASET_EXAMPLES.nonArrayObject);
    const stringResult = validateDataset("not-an-array");

    expect(objectResult.valid).toBe(false);
    expect(stringResult.valid).toBe(false);
  });

  it("rejects records with missing required fields", () => {
    const result = validateDataset([{ id: "X-1", title: "Only title" }]);
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.details.some((d) => d.includes("description"))).toBe(true);
      expect(result.details.some((d) => d.includes("status"))).toBe(true);
    }
  });

  it("rejects records with incorrect field types and unsupported status", () => {
    const result = validateDataset(INVALID_DATASET_EXAMPLES.malformedItems);
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.details.some((d) => d.includes('"id"'))).toBe(true);
      expect(result.details.some((d) => d.includes('"title"'))).toBe(true);
      expect(result.details.some((d) => d.includes('"status"'))).toBe(true);
    }
  });
});
