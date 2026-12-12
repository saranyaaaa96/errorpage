import type {
  DatasetDefinition,
  DatasetId,
  InvalidSampleKey,
  ProjectItem,
} from "../types/project";

export const DATASET_A_ITEMS: ProjectItem[] = [
  {
    id: "A-001",
    title: "Interface Components",
    description: "Reusable frontend interface elements.",
    status: "Completed",
  },
  {
    id: "A-002",
    title: "Responsive Layout",
    description: "Layouts adapted for multiple screen sizes.",
    status: "In Progress",
  },
  {
    id: "A-003",
    title: "Accessibility Review",
    description: "Keyboard navigation and accessibility checks.",
    status: "Pending",
  },
];

export const DATASET_B_ITEMS: ProjectItem[] = [
  {
    id: "B-001",
    title: "Design Tokens",
    description: "Consistent colors, spacing, and typography.",
    status: "Completed",
  },
  {
    id: "B-002",
    title: "Component Library",
    description: "Shared design and interface components.",
    status: "In Progress",
  },
  {
    id: "B-003",
    title: "Prototype Review",
    description: "Review of interface behavior and usability.",
    status: "Pending",
  },
];

export const MOCK_DATASETS: Record<DatasetId, DatasetDefinition> = {
  "dataset-a": {
    id: "dataset-a",
    label: "Dataset A — Product Development",
    shortName: "Dataset A",
    description: "Core frontend engineering milestones and delivery checks.",
    items: DATASET_A_ITEMS,
  },
  "dataset-b": {
    id: "dataset-b",
    label: "Dataset B — Design Operations",
    shortName: "Dataset B",
    description: "Shared design system tokens, library work, and usability reviews.",
    items: DATASET_B_ITEMS,
  },
};

export const EMPTY_DATASET: ProjectItem[] = [];

export const INVALID_DATASET_EXAMPLES: Record<InvalidSampleKey, unknown> = {
  malformedItems: [
    {
      id: 123,
      title: null,
      status: "Unknown",
    },
  ],
  nullValue: null,
  nonArrayObject: { invalid: true },
};

export const INVALID_SAMPLE_OPTIONS: {
  key: InvalidSampleKey;
  label: string;
}[] = [
  { key: "malformedItems", label: "Malformed Record" },
  { key: "nullValue", label: "Null / Missing" },
  { key: "nonArrayObject", label: "Non-Array Object" },
];

export const DEFAULT_INVALID_DATASET: unknown =
  INVALID_DATASET_EXAMPLES.malformedItems;
