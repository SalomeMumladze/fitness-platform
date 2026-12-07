import { OAUTH_ENDPOINTS } from "../constants/oauth.constants";
import type { OAuthProvider } from "../types/oauth.types";

export const useSocialAuth = () => {
  const authenticate = (provider: OAuthProvider): void => {
    const baseUrl = import.meta.env.VITE_API_URL.replace(/\/+$/, "");

    window.location.assign(`${baseUrl}${OAUTH_ENDPOINTS[provider]}`);
  };

  return { authenticate };
};
