import { describe, expect, it } from "vitest";
import { buildPaymentInput } from "./orderPayment";

const user = { id: "u1", name: "Officer" };

describe("buildPaymentInput", () => {
  it("records who received a cash payment", () => {
    expect(
      buildPaymentInput("direct_cash", 100, "ETB", { receiptNumber: " R-1 " }, user),
    ).toEqual({
      method: "CASH",
      amount: 100,
      currency: "ETB",
      receivedById: "u1",
      receivedByName: "Officer",
      receiptNumber: "R-1",
    });
  });

  it("converts the deposit date of a bank transfer to ISO", () => {
    const input = buildPaymentInput(
      "bank_transfer",
      50,
      "ETB",
      {
        bankName: "CBE",
        referenceNumber: "T1",
        accountName: "A",
        accountNumber: "1",
        depositedAt: "2026-03-01T09:00",
      },
      null,
    );
    expect(input).toMatchObject({
      method: "BANK_TRANSFER",
      bankName: "CBE",
      depositedAt: new Date("2026-03-01T09:00").toISOString(),
    });
  });

  it("builds check, credit and cash-on-delivery payments", () => {
    expect(buildPaymentInput("check", 1, "ETB", { checkNumber: "C1" }, null)).toMatchObject({
      method: "CHECK",
      checkNumber: "C1",
      bankName: "",
    });
    expect(buildPaymentInput("credit", 1, "ETB", { couponCode: "X" }, null)).toEqual({
      method: "CREDIT",
      amount: 1,
      currency: "ETB",
      couponCode: "X",
    });
    expect(buildPaymentInput("cash_on_delivery", 1, "ETB", {}, null)).toEqual({
      method: "CASH_ON_DELIVERY",
      amount: 1,
      currency: "ETB",
    });
  });
});
