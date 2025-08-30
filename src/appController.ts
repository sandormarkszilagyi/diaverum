import { useEffect, useState, useTransition } from "react";
import { getRawLabResult } from "./api/labResult";
import { parseLabResult } from "./parseLabResult";
import type { LabResult } from "./domain";
import type { AppVM } from "./App";
import { getErrorMessage } from "./utils/errors";

export const useAppController = (): AppVM => {
  const [labResult, setLabResult] = useState<LabResult>();
  const [error, setError] = useState<string>();
  const [isLoading, startTransition] = useTransition();

  useEffect(() => {
    startTransition(async () => {
      try {
        const labResult = await getRawLabResult();
        setLabResult(parseLabResult(labResult));
      } catch (error) {
        setError(getErrorMessage(error));
      }
    });
  }, [startTransition]);

  return {
    isLoading,
    labResult,
    error,
  };
};
