import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

import { mergeSearchParams, removeSearchParams } from "../utils/searchParams";

import type {
  UpdateSearchParamsOptions,
  SearchParamValues,
} from "../types/searchParams.types";

export const useUrlSearchParams = () => {
  const [params, setParams] = useSearchParams();

  // Update selected URL parameters.
  const updateParams = useCallback(
    (
      values: SearchParamValues,
      defaults: SearchParamValues = {},
      options: UpdateSearchParamsOptions = {},
    ) => {
      const { replace = true, resetKeys = [] } = options;

      setParams(
        (previous) => {
          const next = mergeSearchParams(previous, values, defaults);

          return removeSearchParams(next, resetKeys);
        },
        { replace },
      );
    },
    [setParams],
  );

  // Remove selected URL parameters.
  const clearParams = useCallback(
    (keys: string[], replace = true) => {
      setParams((previous) => removeSearchParams(previous, keys), { replace });
    },
    [setParams],
  );

  return {
    params,
    updateParams,
    clearParams,
  };
};
