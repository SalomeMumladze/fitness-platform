import type { SearchParamValues } from "../types/searchParams";

// Read a string parameter with a fallback value.
export const getStringParam = (
  params: URLSearchParams,
  key: string,
  fallback = "",
): string => {
  return params.get(key) ?? fallback;
};

// Read and validate a positive integer parameter.
export const getNumberParam = (
  params: URLSearchParams,
  key: string,
  fallback = 1,
): number => {
  const value = Number(params.get(key));

  return Number.isSafeInteger(value) && value > 0 ? value : fallback;
};

// Read a boolean parameter.
export const getBooleanParam = (
  params: URLSearchParams,
  key: string,
  fallback = false,
): boolean => {
  const value = params.get(key);

  if (value === "true") return true;
  if (value === "false") return false;

  return fallback;
};

// Read a parameter from a predefined set of values.
export const getEnumParam = <T extends string>(
  params: URLSearchParams,
  key: string,
  allowedValues: readonly T[],
  fallback: T,
): T => {
  const value = params.get(key);

  return allowedValues.find((item) => item === value) ?? fallback;
};

// Update parameters and remove empty or default values.
export const mergeSearchParams = (
  current: URLSearchParams,
  values: SearchParamValues,
  defaults: SearchParamValues = {},
): URLSearchParams => {
  const params = new URLSearchParams(current);

  Object.entries(values).forEach(([key, value]) => {
    if (
      value === undefined ||
      value === null ||
      value === "" ||
      value === defaults[key]
    ) {
      params.delete(key);
      return;
    }

    params.set(key, String(value));
  });

  return params;
};

// Remove specific parameters without affecting other values.
export const removeSearchParams = (
  current: URLSearchParams,
  keys: string[],
): URLSearchParams => {
  const params = new URLSearchParams(current);

  keys.forEach((key) => params.delete(key));

  return params;
};
