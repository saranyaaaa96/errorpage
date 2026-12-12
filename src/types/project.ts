export type ProjectStatus = "Completed" | "In Progress" | "Pending";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
}

export type DatasetId = "dataset-a" | "dataset-b";

export type DemoScenario = "normal" | "loading" | "empty" | "invalid" | "error";

export type InvalidSampleKey = "malformedItems" | "nullValue" | "nonArrayObject";

export interface ActivityEntry {
  id: number;
  message: string;
  tone: "neutral" | "info" | "warning" | "error" | "success";
}

export type DemoStatus =
  | "operational"
  | "loading"
  | "empty"
  | "invalid"
  | "error"
  | "recovered";

export interface DatasetDefinition {
  id: DatasetId;
  label: string;
  shortName: string;
  description: string;
  items: ProjectItem[];
}
