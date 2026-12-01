import { useNavigate } from "react-router-dom";
import { message } from "antd";

import { useAppDispatch } from "@/app/hooks";
import { api } from "@/services/api";

import { useLogoutMutation } from "../api/authApi";
import { clearCredentials } from "../store/authSlice";

export const useLogout = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [logoutMutation, { isLoading }] =
    useLogoutMutation();

  const logout = async (): Promise<void> => {
    if (isLoading) return;

    try {
      await logoutMutation().unwrap();

      dispatch(clearCredentials());
      dispatch(api.util.resetApiState());

      navigate("/login", { replace: true });
    } catch {
      message.error(
        "Unable to log out. Please try again.",
      );
    }
  };

  return {
    logout,
    isLoading,
  };
};