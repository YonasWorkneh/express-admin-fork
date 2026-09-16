import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { AxiosError, type AxiosAdapter, type InternalAxiosRequestConfig } from "axios";

vi.mock("./authSession", () => ({ refreshSessionTokens: vi.fn() }));

import api, { setup } from "./api";
import { refreshSessionTokens } from "./authSession";

const dispatch = vi.fn();
const refresh = vi.mocked(refreshSessionTokens);

/** Fake server: 401 unless the request carries the given token. */
const serverAccepting = (validToken: string): AxiosAdapter =>
  vi.fn(async (config: InternalAxiosRequestConfig) => {
    const auth = config.headers.get("Authorization");
    if (auth === `Bearer ${validToken}`) {
      return { data: { ok: true, url: config.url }, status: 200, statusText: "OK", headers: {}, config };
    }
    throw new AxiosError("Unauthorized", "ERR_BAD_REQUEST", config, null, {
      data: { message: "jwt expired" },
      status: 401,
      statusText: "Unauthorized",
      headers: {},
      config,
    });
  });

describe("api client token refresh", () => {
  beforeAll(() => setup({ dispatch }));

  beforeEach(() => {
    localStorage.clear();
    dispatch.mockReset();
    refresh.mockReset();
  });

  it("sends the stored access token", async () => {
    localStorage.setItem("accessToken", "good");
    api.defaults.adapter = serverAccepting("good");
    await expect(api.get("/x")).resolves.toMatchObject({ data: { ok: true } });
    expect(refresh).not.toHaveBeenCalled();
  });

  it("refreshes once for concurrent 401s and retries each request", async () => {
    localStorage.setItem("accessToken", "old");
    localStorage.setItem("refreshToken", "r1");
    api.defaults.adapter = serverAccepting("new");
    refresh.mockResolvedValue({ accessToken: "new", refreshToken: "r2" });

    const results = await Promise.all([api.get("/a"), api.get("/b"), api.get("/c")]);

    expect(results.map((r) => r.data.url)).toEqual(["/a", "/b", "/c"]);
    expect(refresh).toHaveBeenCalledTimes(1);
    expect(refresh).toHaveBeenCalledWith("r1");
    expect(localStorage.getItem("accessToken")).toBe("new");
    expect(localStorage.getItem("refreshToken")).toBe("r2");
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "auth/tokensRefreshed",
        payload: { accessToken: "new", refreshToken: "r2" },
      }),
    );
  });

  it("logs out when the refresh fails", async () => {
    localStorage.setItem("accessToken", "old");
    localStorage.setItem("refreshToken", "r1");
    api.defaults.adapter = serverAccepting("never");
    refresh.mockRejectedValue(new Error("Session refresh failed"));

    await expect(api.get("/x")).rejects.toThrow("Session refresh failed");
    expect(localStorage.getItem("refreshToken")).toBeNull();
    expect(dispatch).toHaveBeenCalledWith(expect.objectContaining({ type: "auth/logout" }));
  });

  it("logs out without calling refresh when there is no refresh token", async () => {
    localStorage.setItem("accessToken", "old");
    api.defaults.adapter = serverAccepting("never");

    await expect(api.get("/x")).rejects.toMatchObject({ response: { status: 401 } });
    expect(refresh).not.toHaveBeenCalled();
    expect(dispatch).toHaveBeenCalledWith(expect.objectContaining({ type: "auth/logout" }));
  });

  it("does not try to refresh after a failed login", async () => {
    localStorage.setItem("refreshToken", "r1");
    api.defaults.adapter = serverAccepting("never");

    await expect(api.post("/auth/login", {})).rejects.toMatchObject({ response: { status: 401 } });
    expect(refresh).not.toHaveBeenCalled();
    expect(dispatch).not.toHaveBeenCalled();
  });
});
