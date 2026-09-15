import type { CreatePaymentInput } from "@/lib/api/payment";

export type PaymentMethodId =
  | "bank_transfer"
  | "direct_cash"
  | "cash_on_delivery"
  | "credit"
  | "check";

/** Which extra form fields each payment method collects, beyond `paymentType`. */
export const PAYMENT_DETAIL_FIELDS: Record<PaymentMethodId, string[]> = {
  direct_cash: ["receiptNumber"],
  bank_transfer: [
    "bankName",
    "referenceNumber",
    "accountName",
    "accountNumber",
    "depositedAt",
  ],
  check: [
    "bankName",
    "checkNumber",
    "checkIssueDate",
    "checkDueDate",
    "payerName",
  ],
  credit: ["couponCode"],
  cash_on_delivery: [],
};

/** Builds the POST /payment body for the chosen method from the payment-section form fields. */
export function buildPaymentInput(
  paymentType: PaymentMethodId,
  amount: number,
  currency: string,
  values: Record<string, unknown>,
  receivedBy: { id: string; name: string } | null,
): CreatePaymentInput {
  const str = (key: string) => String(values[key] ?? "").trim();
  switch (paymentType) {
    case "direct_cash":
      return {
        method: "CASH",
        amount,
        currency,
        receivedById: receivedBy?.id ?? "",
        receivedByName: receivedBy?.name ?? "",
        receiptNumber: str("receiptNumber"),
      };
    case "bank_transfer":
      return {
        method: "BANK_TRANSFER",
        amount,
        currency,
        bankName: str("bankName"),
        referenceNumber: str("referenceNumber"),
        accountName: str("accountName"),
        accountNumber: str("accountNumber"),
        depositedAt: values.depositedAt
          ? new Date(String(values.depositedAt)).toISOString()
          : "",
      };
    case "check":
      return {
        method: "CHECK",
        amount,
        currency,
        bankName: str("bankName"),
        checkNumber: str("checkNumber"),
        checkIssueDate: str("checkIssueDate"),
        checkDueDate: str("checkDueDate"),
        payerName: str("payerName"),
      };
    case "credit":
      return {
        method: "CREDIT",
        amount,
        currency,
        couponCode: str("couponCode"),
      };
    case "cash_on_delivery":
      return {
        method: "CASH_ON_DELIVERY",
        amount,
        currency,
      };
  }
}
