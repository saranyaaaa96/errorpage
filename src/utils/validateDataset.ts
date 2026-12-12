import type { ProjectItem, ProjectStatus } from "../types/project";

const ALLOWED_STATUSES: ReadonlySet<ProjectStatus> = new Set([
  "Completed",
  "In Progress",
  "Pending",
]);

export interface ValidationSuccess {
  valid: true;
  items: ProjectItem[];
}

export interface ValidationFailure {
  valid: false;
  reason: string;
  details: string[];
}

export type DatasetValidationResult = ValidationSuccess | ValidationFailure;

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidStatus(value: unknown): value is ProjectStatus {
  return (
    typeof value === "string" &&
    ALLOWED_STATUSES.has(value as ProjectStatus)
  );
}

/**
 * Validates runtime dataset input before rendering protected content.
 * Empty arrays are treated as valid so the empty-state UI handles them gracefully.
 */
export function validateDataset(input: unknown): DatasetValidationResult {
  if (input === null || input === undefined) {
    return {
      valid: false,
      reason: "Dataset input is missing (null or undefined).",
      details: ["Expected an array of project records, but received no data."],
    };
  }

  if (!Array.isArray(input)) {
    return {
      valid: false,
      reason: "Dataset input must be an array of records.",
      details: [`Received type "${typeof input}" instead of an array.`],
    };
  }

  const details: string[] = [];
  const validatedItems: ProjectItem[] = [];

  input.forEach((entry, index) => {
    const label = `Record #${index + 1}`;
    if (!isPlainRecord(entry)) {
      details.push(`${label}: Expected an object record.`);
      return;
    }

    const itemErrors: string[] = [];

    if (!isNonEmptyString(entry.id)) {
      itemErrors.push(`${label}: "id" must be a non-empty string.`);
    }
    if (!isNonEmptyString(entry.title)) {
      itemErrors.push(`${label}: "title" must be a non-empty string.`);
    }
    if (!isNonEmptyString(entry.description)) {
      itemErrors.push(`${label}: "description" must be a non-empty string.`);
    }
    if (!isValidStatus(entry.status)) {
      itemErrors.push(
        `${label}: "status" must be Completed, In Progress, or Pending.`
      );
    }

    if (itemErrors.length > 0) {
      details.push(...itemErrors);
      return;
    }

    validatedItems.push({
      id: (entry.id as string).trim(),
      title: (entry.title as string).trim(),
      description: (entry.description as string).trim(),
      status: entry.status as ProjectStatus,
    });
  });

  if (details.length > 0) {
    return {
      valid: false,
      reason: "One or more records failed runtime validation.",
      details,
    };
  }

  return {
    valid: true,
    items: validatedItems,
  };
}
