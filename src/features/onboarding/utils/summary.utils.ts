import dayjs from "dayjs";

export const formatEnum = (value: string | null) =>
  value
    ? value
        .toLowerCase()
        .replaceAll("_", " ")
        .replace(/^./, (char) => char.toUpperCase())
    : null;

export const formatList = (values: string[]) =>
  values.length ? values.map((value) => formatEnum(value)).join(", ") : null;

export const formatMeasurement = (value: number | null, unit: string) =>
  value === null ? null : `${value} ${unit}`;

export const formatDate = (value: string | null) =>
  value && dayjs(value).isValid() ? dayjs(value).format("DD MMM YYYY") : null;

export const formatAge = (dateOfBirth: string | null) =>
  dateOfBirth && dayjs(dateOfBirth).isValid()
    ? `${dayjs().diff(dayjs(dateOfBirth), "year")} years`
    : null;
