export type SearchParamPrimitive = string | number | boolean;

export type SearchParamValue =
  | SearchParamPrimitive
  | readonly SearchParamPrimitive[]
  | null
  | undefined;

export type SearchParamValues = Record<string, SearchParamValue>;

export interface UpdateSearchParamsOptions {
  replace?: boolean;
  resetKeys?: string[];
}
