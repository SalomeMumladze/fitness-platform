import type { OAuthProvider } from "../types/oauth.types";

export const OAUTH_ENDPOINTS: Record<OAuthProvider, string> = {
  google: "/auth/google",
  facebook: "/auth/facebook",
};

export const OAUTH_ERRORS: Record<string, string> = {
  account_exists: "An account with this email already exists.",

  authentication_cancelled: "Authentication was cancelled.",

  authentication_failed: "Authentication failed. Please try again.",

  email_required: "Your social account does not provide an email address.",

  email_verification_required: "Email verification is required to continue.",
};
