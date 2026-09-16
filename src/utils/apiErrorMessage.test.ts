import { describe, expect, it } from "vitest";
import { AxiosError, type AxiosResponse } from "axios";
import { getUserFacingApiError } from "./apiErrorMessage";

const axiosErrorWith = (data: unknown) =>
  new AxiosError("Request failed", "ERR_BAD_REQUEST", undefined, undefined, {
    data,
    status: 400,
  } as AxiosResponse);

describe("getUserFacingApiError", () => {
  it("uses the backend message", () => {
    expect(getUserFacingApiError(axiosErrorWith({ message: "Branch not found" }))).toBe(
      "Branch not found",
    );
  });

  it("reads nested and alternate message fields", () => {
    expect(getUserFacingApiError(axiosErrorWith({ data: { error: "Nested" } }))).toBe("Nested");
    expect(getUserFacingApiError(axiosErrorWith({ errors: ["First"] }))).toBe("First");
  });

  it("hides technical auth messages and empty messages behind the fallback", () => {
    expect(getUserFacingApiError(axiosErrorWith({ message: "jwt expired" }), "Oops")).toBe("Oops");
    expect(getUserFacingApiError(axiosErrorWith({ message: "  " }), "Oops")).toBe("Oops");
  });

  it("uses plain Error messages and handles unknown values", () => {
    expect(getUserFacingApiError(new Error("Boom"))).toBe("Boom");
    expect(getUserFacingApiError(42, "Fallback")).toBe("Fallback");
  });
});
