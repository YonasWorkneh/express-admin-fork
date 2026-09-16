import { beforeEach, describe, expect, it } from "vitest";
import type { User } from "@/types/auth";
import { clearSession, readSession, saveSession } from "./session";

const user = { id: "u1", name: "Officer", role: { id: "r1", name: "SUPER_ADMIN" } } as unknown as User;

describe("session storage", () => {
  beforeEach(() => localStorage.clear());

  it("round-trips a saved session", () => {
    saveSession({ user, accessToken: "a", refreshToken: "r" });
    expect(readSession()).toEqual({
      accessToken: "a",
      refreshToken: "r",
      user,
      role: user.role,
    });
  });

  it("drops a corrupt user and keeps the tokens", () => {
    localStorage.setItem("accessToken", "a");
    localStorage.setItem("user", "{not json");
    expect(readSession()).toMatchObject({ accessToken: "a", user: null, role: null });
    expect(localStorage.getItem("user")).toBeNull();
  });

  it("clears everything", () => {
    saveSession({ user, accessToken: "a", refreshToken: "r" });
    clearSession();
    expect(readSession()).toEqual({ accessToken: null, refreshToken: null, user: null, role: null });
  });
});
