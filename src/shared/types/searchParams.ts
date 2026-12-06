export type SearchParamValue = string | number | boolean | null | undefined;

export type SearchParamValues = Record<string, SearchParamValue>;

export interface UpdateSearchParamsOptions {
  replace?: boolean;
  resetKeys?: string[];
}
