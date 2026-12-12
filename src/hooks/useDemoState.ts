import { useCallback, useEffect, useRef, useState } from "react";
import {
  EMPTY_DATASET,
  INVALID_DATASET_EXAMPLES,
  MOCK_DATASETS,
} from "../data/mockDatasets";
import type {
  ActivityEntry,
  DatasetDefinition,
  DatasetId,
  DemoScenario,
  DemoStatus,
  InvalidSampleKey,
} from "../types/project";

const MOCK_LOADING_DELAY_MS = 850;
const MAX_ACTIVITY_ENTRIES = 5;

export interface UseDemoStateReturn {
  datasetId: DatasetId;
  datasetMeta: DatasetDefinition;
  scenario: DemoScenario;
  status: DemoStatus;
  invalidSampleKey: InvalidSampleKey;
  rawData: unknown;
  shouldThrowError: boolean;
  boundaryResetKey: number;
  isRecovered: boolean;
  activityLog: ActivityEntry[];
  selectDataset: (nextDatasetId: DatasetId) => void;
  selectScenario: (nextScenario: DemoScenario) => void;
  selectInvalidSample: (nextKey: InvalidSampleKey) => void;
  recordBoundaryError: (error: Error) => void;
  recoverFromError: () => void;
  restoreSampleData: () => void;
  resetDemo: () => void;
}

export function useDemoState(): UseDemoStateReturn {
  const [datasetId, setDatasetId] = useState<DatasetId>("dataset-a");
  const [scenario, setScenario] = useState<DemoScenario>("normal");
  const [invalidSampleKey, setInvalidSampleKey] =
    useState<InvalidSampleKey>("malformedItems");
  const [isRecovered, setIsRecovered] = useState<boolean>(false);
  const [boundaryResetKey, setBoundaryResetKey] = useState<number>(0);
  const [activityLog, setActivityLog] = useState<ActivityEntry[]>([
    {
      id: 1,
      message: "Initialized preview with Dataset A — Product Development.",
      tone: "neutral",
    },
  ]);

  const timerRef = useRef<number | null>(null);
  const loadingTokenRef = useRef<number>(0);
  const nextLogIdRef = useRef<number>(2);

  const pushActivity = useCallback(
    (message: string, tone: ActivityEntry["tone"]) => {
      const entryId = nextLogIdRef.current;
      nextLogIdRef.current += 1;
      setActivityLog((prev) =>
        [{ id: entryId, message, tone }, ...prev].slice(0, MAX_ACTIVITY_ENTRIES)
      );
    },
    []
  );

  const clearPendingLoad = useCallback(() => {
    loadingTokenRef.current += 1;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  const selectScenario = useCallback(
    (nextScenario: DemoScenario) => {
      clearPendingLoad();
      setIsRecovered(false);
      setBoundaryResetKey((prev) => prev + 1);

      if (nextScenario === "loading") {
        const activeToken = loadingTokenRef.current;
        setScenario("loading");
        pushActivity("Started simulated loading transition (850ms).", "info");
        timerRef.current = window.setTimeout(() => {
          if (loadingTokenRef.current === activeToken) {
            timerRef.current = null;
            setScenario("normal");
            pushActivity(
              `Loading finished — rendered ${MOCK_DATASETS[datasetId].shortName}.`,
              "success"
            );
          }
        }, MOCK_LOADING_DELAY_MS);
        return;
      }

      if (nextScenario === "empty") {
        pushActivity("Switched to Empty State (0 records).", "neutral");
      } else if (nextScenario === "invalid") {
        pushActivity(
          "Switched to Invalid Input — blocked safely by runtime validator.",
          "warning"
        );
      } else if (nextScenario === "error") {
        pushActivity(
          "Triggered Simulate Error inside protected component.",
          "error"
        );
      } else {
        pushActivity(
          `Displaying normal ${MOCK_DATASETS[datasetId].shortName} records.`,
          "neutral"
        );
      }

      setScenario(nextScenario);
    },
    [clearPendingLoad, datasetId, pushActivity]
  );

  const selectDataset = useCallback(
    (nextDatasetId: DatasetId) => {
      clearPendingLoad();
      setDatasetId(nextDatasetId);
      setScenario("normal");
      setIsRecovered(false);
      setBoundaryResetKey((prev) => prev + 1);
      pushActivity(
        `Switched dataset to ${MOCK_DATASETS[nextDatasetId].label}.`,
        "neutral"
      );
    },
    [clearPendingLoad, pushActivity]
  );

  const selectInvalidSample = useCallback(
    (nextKey: InvalidSampleKey) => {
      setInvalidSampleKey(nextKey);
      pushActivity(`Tested invalid input preset (${nextKey}).`, "warning");
    },
    [pushActivity]
  );

  const recordBoundaryError = useCallback(
    (error: Error) => {
      pushActivity(`ErrorBoundary caught: "${error.message}"`, "error");
    },
    [pushActivity]
  );

  const recoverFromError = useCallback(() => {
    clearPendingLoad();
    setScenario("normal");
    setIsRecovered(true);
    setBoundaryResetKey((prev) => prev + 1);
    pushActivity(
      `Recovered cleanly — restored ${MOCK_DATASETS[datasetId].shortName}.`,
      "success"
    );
  }, [clearPendingLoad, datasetId, pushActivity]);

  const restoreSampleData = useCallback(() => {
    clearPendingLoad();
    setScenario("normal");
    setIsRecovered(false);
    setBoundaryResetKey((prev) => prev + 1);
    pushActivity(
      `Loaded sample data for ${MOCK_DATASETS[datasetId].shortName}.`,
      "success"
    );
  }, [clearPendingLoad, datasetId, pushActivity]);

  const resetDemo = useCallback(() => {
    clearPendingLoad();
    setDatasetId("dataset-a");
    setScenario("normal");
    setInvalidSampleKey("malformedItems");
    setIsRecovered(false);
    setBoundaryResetKey((prev) => prev + 1);
    pushActivity("Reset demo to Dataset A (Operational).", "neutral");
  }, [clearPendingLoad, pushActivity]);

  const datasetMeta = MOCK_DATASETS[datasetId];

  let rawData: unknown = datasetMeta.items;
  if (scenario === "empty") {
    rawData = EMPTY_DATASET;
  } else if (scenario === "invalid") {
    rawData = INVALID_DATASET_EXAMPLES[invalidSampleKey];
  }

  let status: DemoStatus = "operational";
  if (scenario === "loading") {
    status = "loading";
  } else if (scenario === "empty") {
    status = "empty";
  } else if (scenario === "invalid") {
    status = "invalid";
  } else if (scenario === "error") {
    status = "error";
  } else if (isRecovered) {
    status = "recovered";
  }

  return {
    datasetId,
    datasetMeta,
    scenario,
    status,
    invalidSampleKey,
    rawData,
    shouldThrowError: scenario === "error",
    boundaryResetKey,
    isRecovered,
    activityLog,
    selectDataset,
    selectScenario,
    selectInvalidSample,
    recordBoundaryError,
    recoverFromError,
    restoreSampleData,
    resetDemo,
  };
}
