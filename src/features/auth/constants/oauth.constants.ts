import type { OAuthProvider } from "../types/oauth.types";

export const OAUTH_ENDPOINTS: Record<OAuthProvider, string> = {
  google: "/auth/google",
  facebook: "/auth/facebook",
  apple: "/auth/apple",
};

export const OAUTH_ERRORS: Record<string, string> = {
  account_exists:
    "An account with this email already exists. Please sign in using your original authentication method.",

  authentication_cancelled:
    "Authentication was cancelled.",

  authentication_failed:
    "Authentication failed. Please try again.",
};