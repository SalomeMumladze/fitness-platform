import { useLanguage } from "@/features/language/hooks/useLanguage";

import {
  useStartSessionMutation,
  useFinishSessionMutation,
  useCancelSessionMutation,
  useUpdateSessionHistoryMutation,
  useDeleteSessionHistoryMutation,
} from "../api/sessionApi";

import type {
  StartSessionPayload,
  UpdateSessionHistoryPayload,
  SessionVersionParams,
} from "../types/session.types";

export function useSessionMutations() {
  const { language } = useLanguage();

  const [startSession, startState] = useStartSessionMutation();

  const [finishSession, finishState] = useFinishSessionMutation();

  const [cancelSession, cancelState] = useCancelSessionMutation();

  const [updateHistory, updateHistoryState] = useUpdateSessionHistoryMutation();

  const [deleteHistory, deleteHistoryState] = useDeleteSessionHistoryMutation();

  const start = (data: StartSessionPayload = {}) =>
    startSession({
      data,
      language,
    }).unwrap();

  const finish = (params: SessionVersionParams) =>
    finishSession(params).unwrap();

  const cancel = (params: SessionVersionParams) =>
    cancelSession(params).unwrap();

  const editHistory = (id: string, data: UpdateSessionHistoryPayload) =>
    updateHistory({
      id,
      data,
      language,
    }).unwrap();

  const removeHistory = (id: string) => deleteHistory(id).unwrap();

  return {
    start,
    finish,
    cancel,
    editHistory,
    removeHistory,

    isStarting: startState.isLoading,
    isFinishing: finishState.isLoading,
    isCancelling: cancelState.isLoading,
    isUpdatingHistory: updateHistoryState.isLoading,
    isDeletingHistory: deleteHistoryState.isLoading,
  };
}
