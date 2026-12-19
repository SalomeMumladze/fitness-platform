import { useCallback, useEffect, useRef, useState } from "react";

import { useLanguage } from "@/features/language/hooks/useLanguage";

import { useUpdateSessionMutation } from "@/features/workouts/api/sessionApi";

import { SESSION_AUTOSAVE_DELAY } from "@/features/workouts/constants/session.constants";

import { mapSessionToPayload } from "@/features/workouts/utils/mapSessionToPayload";

import type { WorkoutSession } from "@/features/workouts/types/session.types";

export type WorkoutAutosaveStatus =
  | "saved"
  | "pending"
  | "saving"
  | "error"
  | "conflict";

interface UseWorkoutAutosaveOptions {
  session: WorkoutSession;
  getSession: () => WorkoutSession;
  enabled?: boolean;
}

function getSignature(session: WorkoutSession) {
  const { updatedAt: _, ...payload } = mapSessionToPayload(session);

  return JSON.stringify(payload);
}

function isConflict(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    error.status === 409
  );
}

export function useWorkoutAutosave({
  session,
  getSession,
  enabled = true,
}: UseWorkoutAutosaveOptions) {
  const { language } = useLanguage();

  const [updateSession] = useUpdateSessionMutation();

  const [status, setStatus] = useState<WorkoutAutosaveStatus>("saved");

  const [error, setError] = useState<unknown>(null);

  const versionRef = useRef(session.updatedAt);

  const savedSignatureRef = useRef(getSignature(session));

  const getSessionRef = useRef(getSession);

  const mountedRef = useRef(false);

  const conflictRef = useRef(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const inFlightRef = useRef<Promise<string> | null>(null);

  useEffect(() => {
    getSessionRef.current = getSession;
  }, [getSession]);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
    };
  }, []);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const flush = useCallback((): Promise<string> => {
    clearTimer();

    if (conflictRef.current) {
      return Promise.reject(new Error("Workout version conflict."));
    }

    if (inFlightRef.current) {
      return inFlightRef.current;
    }

    const save = async (): Promise<string> => {
      while (true) {
        const current = getSessionRef.current();

        const signature = getSignature(current);

        if (signature === savedSignatureRef.current) {
          if (mountedRef.current) {
            setStatus("saved");
            setError(null);
          }

          return versionRef.current;
        }

        if (mountedRef.current) {
          setStatus("saving");
          setError(null);
        }

        try {
          const response = await updateSession({
            id: current.id,
            language,

            data: {
              ...mapSessionToPayload(current),

              updatedAt: versionRef.current,
            },
          }).unwrap();

          versionRef.current = response.updatedAt;

          savedSignatureRef.current = signature;
        } catch (saveError) {
          const conflict = isConflict(saveError);

          conflictRef.current = conflict;

          if (mountedRef.current) {
            setStatus(conflict ? "conflict" : "error");

            setError(saveError);
          }

          throw saveError;
        }
      }
    };

    const request = Promise.resolve()
      .then(save)
      .finally(() => {
        inFlightRef.current = null;
      });

    inFlightRef.current = request;

    return request;
  }, [clearTimer, language, updateSession]);

  const signature = getSignature(session);

  useEffect(() => {
    clearTimer();

    if (
      !enabled ||
      conflictRef.current ||
      signature === savedSignatureRef.current
    ) {
      return;
    }

    if (!inFlightRef.current) {
      setStatus("pending");
    }

    timerRef.current = setTimeout(() => {
      void flush().catch(() => {
        // Error state is handled by flush.
      });
    }, SESSION_AUTOSAVE_DELAY);

    return clearTimer;
  }, [signature, enabled, flush, clearTimer]);

  const retry = useCallback(() => {
    return flush();
  }, [flush]);

  const getVersion = useCallback(() => versionRef.current, []);

  const hasUnsavedChanges =
    signature !== savedSignatureRef.current || status === "saving";

  useEffect(() => {
    if (!hasUnsavedChanges) {
      return;
    }

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasUnsavedChanges]);

  return {
    status,
    error,

    flush,
    retry,
    getVersion,

    hasUnsavedChanges,

    isSaving: status === "saving",
    isSaved: status === "saved",
    hasError: status === "error",
    hasConflict: status === "conflict",
  };
}
