import type { ReactNode } from "react";
import type { DemoStatus } from "../../types/project";
import {
  AlertTriangleIcon,
  CircleCheckIcon,
  CircleXIcon,
  InboxIcon,
  LoaderCircleIcon,
  ShieldCheckIcon,
} from "./Icons";

interface StatusIndicatorProps {
  status: DemoStatus;
}

interface StatusConfig {
  label: string;
  tone: "success" | "info" | "neutral" | "warning" | "error";
  icon: ReactNode;
}

const STATUS_MAP: Record<DemoStatus, StatusConfig> = {
  operational: {
    label: "Operational",
    tone: "success",
    icon: <CircleCheckIcon size={15} />,
  },
  loading: {
    label: "Loading",
    tone: "info",
    icon: <LoaderCircleIcon size={15} className="icon-spin" />,
  },
  empty: {
    label: "Empty",
    tone: "neutral",
    icon: <InboxIcon size={15} />,
  },
  invalid: {
    label: "Invalid Data",
    tone: "warning",
    icon: <AlertTriangleIcon size={15} />,
  },
  error: {
    label: "Error Detected",
    tone: "error",
    icon: <CircleXIcon size={15} />,
  },
  recovered: {
    label: "Recovered",
    tone: "success",
    icon: <ShieldCheckIcon size={15} />,
  },
};

export function StatusIndicator({ status }: StatusIndicatorProps) {
  const config = STATUS_MAP[status];

  return (
    <span className={`status-pill status-pill--${config.tone}`}>
      {config.icon}
      <span>{config.label}</span>
    </span>
  );
}
