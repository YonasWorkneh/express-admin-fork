import { API_BASE_URL } from "./config";

interface RefreshResponse {
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
  };
}

/**
 * Exchange a refresh token for a new token pair via GET /auth/refresh.
 * Uses fetch rather than the axios instance so the request interceptor cannot
 * replace the refresh token with the (expired) access token.
 */
export async function refreshSessionTokens(refreshToken: string): Promise<{
  accessToken: string;
  refreshToken: string;
}> {
  const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${refreshToken}`,
      "Content-Type": "application/json",
    },
  });

  const data = (await res.json()) as RefreshResponse;

  if (
    !res.ok ||
    !data.success ||
    !data.data?.accessToken ||
    !data.data?.refreshToken
  ) {
    throw new Error(data.message || "Session refresh failed");
  }

  return {
    accessToken: data.data.accessToken,
    refreshToken: data.data.refreshToken,
  };
}
