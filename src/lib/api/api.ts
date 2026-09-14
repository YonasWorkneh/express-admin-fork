import axios, {
  type AxiosInstance,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";
import { API_BASE_URL } from "./config";
import { refreshSessionTokens } from "./authSession";
import {
  clearSession,
  getAccessToken,
  getRefreshToken,
  saveTokens,
} from "@/features/auth/session";
import { logout, tokensRefreshed } from "@/features/auth/authSlice";

export { API_BASE_URL };

interface RetriableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

/** Endpoints whose 401 means "bad credentials", not "session expired". */
const NO_REFRESH_URLS = new Set([
  "/auth/login",
  "/auth/login/mobile",
  "/auth/login/mobile/confirm-password-change",
  "/staff/verify-email",
  "/staff/resend-verification",
  "/auth/refresh",
]);

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

/**
 * One refresh at a time: requests that fail with 401 while a refresh is in
 * flight wait for it and are then retried with the new token.
 */
let refreshInFlight: Promise<string> | null = null;

type Dispatch = (action: unknown) => void;

/** Wires the client to the store. Call once at startup. */
const setup = (store: { dispatch: Dispatch }) => {
  const endSession = () => {
    clearSession();
    store.dispatch(logout());
  };

  const refreshAccessToken = (): Promise<string> => {
    refreshInFlight ??= (async () => {
      const refreshToken = getRefreshToken();
      if (!refreshToken) throw new Error("No refresh token");
      const tokens = await refreshSessionTokens(refreshToken);
      saveTokens(tokens.accessToken, tokens.refreshToken);
      store.dispatch(tokensRefreshed(tokens));
      return tokens.accessToken;
    })().finally(() => {
      refreshInFlight = null;
    });
    return refreshInFlight;
  };

  api.interceptors.request.use((config) => {
    const token = getAccessToken();
    if (token && config.headers) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const original = error.config as RetriableRequestConfig | undefined;

      if (
        !original ||
        error.response?.status !== 401 ||
        original._retry ||
        NO_REFRESH_URLS.has(original.url ?? "")
      ) {
        return Promise.reject(error);
      }

      original._retry = true;
      if (!getRefreshToken()) {
        endSession();
        return Promise.reject(error);
      }
      try {
        const accessToken = await refreshAccessToken();
        original.headers["Authorization"] = `Bearer ${accessToken}`;
        return api(original);
      } catch (refreshError) {
        endSession();
        return Promise.reject(refreshError);
      }
    },
  );
};

export default api;
export { setup };
