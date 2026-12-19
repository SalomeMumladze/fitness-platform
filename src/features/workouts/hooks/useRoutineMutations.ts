import {
  useCreateRoutineMutation,
  useUpdateRoutineMutation,
  useDeleteRoutineMutation,
  useDuplicateRoutineMutation,
} from "../api/routinesApi";

export function useRoutineMutations() {
  const [createRoutine, createState] = useCreateRoutineMutation();

  const [updateRoutine, updateState] = useUpdateRoutineMutation();

  const [deleteRoutine, deleteState] = useDeleteRoutineMutation();

  const [duplicateRoutine, duplicateState] = useDuplicateRoutineMutation();

  return {
    createRoutine,
    updateRoutine,
    deleteRoutine,
    duplicateRoutine,

    isCreating: createState.isLoading,
    isUpdating: updateState.isLoading,
    isDeleting: deleteState.isLoading,
    isDuplicating: duplicateState.isLoading,

    isSaving: createState.isLoading || updateState.isLoading,

    isLoading:
      createState.isLoading ||
      updateState.isLoading ||
      deleteState.isLoading ||
      duplicateState.isLoading,
  };
}
