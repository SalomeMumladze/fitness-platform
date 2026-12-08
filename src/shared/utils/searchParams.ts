import type {
  SearchParamValue,
  SearchParamValues,
} from "../types/searchParams.types";

// Read a string parameter.
export const getStringParam = (
  params: URLSearchParams,
  key: string,
  fallback = "",
): string => {
  return params.get(key) ?? fallback;
};

// Read a positive integer parameter.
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

// Read a validated enum parameter.
export const getEnumParam = <T extends string>(
  params: URLSearchParams,
  key: string,
  allowedValues: readonly T[],
  fallback: T,
): T => {
  const value = params.get(key);

  return allowedValues.find((item) => item === value) ?? fallback;
};

// Read unique comma-separated values.
export const getArrayParam = (
  params: URLSearchParams,
  key: string,
): string[] => {
  return [
    ...new Set(
      params
        .getAll(key)
        .flatMap((value) => value.split(","))
        .map((value) => value.trim())
        .filter(Boolean),
    ),
  ];
};

// Read an array of validated enum values.
export const getEnumArrayParam = <T extends string>(
  params: URLSearchParams,
  key: string,
  allowedValues: readonly T[],
): T[] => {
  const values = getArrayParam(params, key);

  return allowedValues.filter((value) => values.includes(value));
};

// Serialize primitive and array values.
const serializeValue = (value: SearchParamValue): string => {
  if (value === null || value === undefined) {
    return "";
  }

  if (Array.isArray(value)) {
    return [...new Set(value.map(String))].filter(Boolean).sort().join(",");
  }

  return String(value);
};

// Merge values and remove empty or default parameters.
export const mergeSearchParams = (
  current: URLSearchParams,
  values: SearchParamValues,
  defaults: SearchParamValues = {},
): URLSearchParams => {
  const params = new URLSearchParams(current);

  Object.entries(values).forEach(([key, value]) => {
    const serialized = serializeValue(value);

    const defaultValue = serializeValue(defaults[key]);

    if (!serialized || serialized === defaultValue) {
      params.delete(key);
      return;
    }

    params.set(key, serialized);
  });

  return params;
};

// Remove selected parameters.
export const removeSearchParams = (
  current: URLSearchParams,
  keys: string[],
): URLSearchParams => {
  const params = new URLSearchParams(current);

  keys.forEach((key) => params.delete(key));

  return params;
};

// Read an optional non-negative decimal parameter.
export const getOptionalNumberParam = (
  params: URLSearchParams,
  key: string,
): number | undefined => {
  const rawValue = params.get(key);

  if (!rawValue?.trim()) return undefined;

  const value = Number(rawValue);

  return Number.isFinite(value) && value >= 0 ? value : undefined;
};
