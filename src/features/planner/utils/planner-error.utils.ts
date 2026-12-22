export const getPlannerErrorMessage = (
  error: unknown,
  fallback: string,
): string => {
  if (typeof error !== "object" || error === null || !("data" in error)) {
    return fallback;
  }

  const data = error.data;

  if (typeof data === "string") {
    return data || fallback;
  }

  if (typeof data !== "object" || data === null || !("message" in data)) {
    return fallback;
  }

  const message = data.message;

  if (typeof message === "string") {
    return message;
  }

  if (Array.isArray(message)) {
    const messages = message.filter(
      (item): item is string => typeof item === "string",
    );

    return messages.length ? messages.join(". ") : fallback;
  }

  return fallback;
};
