import { store } from "@/app/store";
import { authApi } from "../api/authApi";
import { setCredentials, clearCredentials } from "../store/authSlice";

let pending: Promise<boolean> | null = null;

const refreshSession = async (): Promise<boolean> => {
  const request = store.dispatch(authApi.endpoints.refresh.initiate());

  try {
    const { user, accessToken } = await request.unwrap();

    store.dispatch(setCredentials({ user, accessToken }));

    return true;
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "status" in error &&
      error.status === 401
    ) {
      store.dispatch(clearCredentials());
      return false;
    }

    throw error;
  } finally {
    request.reset();
  }
};

export const restoreSession = (): Promise<boolean> => {
  const { user, accessToken } = store.getState().auth;

  if (user && accessToken) {
    return Promise.resolve(true);
  }

  pending ??= refreshSession().finally(() => {
    pending = null;
  });

  return pending;
};
