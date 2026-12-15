import { message } from "antd";
import { useNavigate } from "react-router-dom";

import { api } from "@/services/api";
import { PATHS } from "@/router/path";
import { useAppDispatch } from "@/app/hooks";

import { useDeleteAccountMutation } from "../api/authApi";
import { clearCredentials } from "../store/authSlice";

import type { DeleteAccountRequest } from "../types/auth.types";

export const useDeleteAccount = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [deleteAccount, { isLoading }] = useDeleteAccountMutation();

  const handleDeleteAccount = async (
    payload: DeleteAccountRequest,
  ): Promise<boolean> => {
    try {
      await deleteAccount(payload).unwrap();

      dispatch(clearCredentials());
      dispatch(api.util.resetApiState());

      message.success("Your account has been deleted successfully.");

      navigate(PATHS.AUTH.LOGIN, { replace: true });

      return true;
    } catch {
      message.error("Failed to delete account. Please try again.");

      return false;
    }
  };

  return {
    handleDeleteAccount,
    isLoading,
  };
};
