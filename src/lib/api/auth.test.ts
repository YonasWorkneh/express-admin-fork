import { describe, expect, it } from "vitest";
import type { LoginResponse } from "@/types/auth";
import {
  loginRequiresPasswordChange,
  normalizeLoginResponse,
  peekAuthTokens,
} from "./auth";

const response = (data: Record<string, unknown>) =>
  ({ success: true, message: "ok", data }) as unknown as LoginResponse;

describe("login response helpers", () => {
  it("finds tokens nested, flat or snake_case", () => {
    const pair = { accessToken: "a", refreshToken: "r" };
    expect(peekAuthTokens(response({ tokens: pair }))).toEqual(pair);
    expect(peekAuthTokens(response(pair))).toEqual(pair);
    expect(peekAuthTokens(response({ access_token: "a", refresh_token: "r" }))).toEqual(pair);
  });

  it("needs both tokens", () => {
    expect(peekAuthTokens(response({ accessToken: "a" }))).toBeNull();
  });

  it("normalizes tokens onto data.tokens", () => {
    expect(normalizeLoginResponse(response({ access_token: "a", refresh_token: "r" })).data.tokens).toEqual({
      accessToken: "a",
      refreshToken: "r",
    });
  });

  it("detects both password-change type spellings", () => {
    expect(loginRequiresPasswordChange(response({ type: "PASSWORD_CHANGE_REQUIRED" }))).toBe(true);
    expect(loginRequiresPasswordChange(response({ type: " PASSWORD_REQUIRE_CHANGE " }))).toBe(true);
    expect(loginRequiresPasswordChange(response({ type: "AUTH_SUCCESS" }))).toBe(false);
  });
});
