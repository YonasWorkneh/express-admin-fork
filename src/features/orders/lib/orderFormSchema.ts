import * as Yup from "yup";
import { phoneRegex } from "./orderForm";

export const buildOrderValidationSchema = () =>
  Yup.object().shape({
    receiverName: Yup.string().required("Receiver name is required"),
    receiverEmail: Yup.string().email("Invalid email"),
    receiverPhone: Yup.string()
      .matches(
        phoneRegex,
        "Phone must be +251 followed by 9 digits, starting with 9 or 7",
      )
      .required("Receiver phone is required"),
    receiverAddress: Yup.string().required("Delivery address is required"),
    pickupAddress: Yup.string().when("fulfillmentType", {
      is: "PICKUP",
      then: (schema) => schema.required("Pickup address is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    serviceTypeId: Yup.string().required("Service type is required"),
    fulfillmentType: Yup.string().required("Fulfillment type is required"),
    weight: Yup.number()
      .min(0.1, "Weight must be greater than 0")
      .required("Weight is required"),
    destination: Yup.string().required("Destination is required"),
    unusualReason: Yup.string().when("isUnusual", {
      is: true,
      then: (schema) =>
        schema.required("Reason is required when item is marked unusual"),
      otherwise: (schema) => schema.notRequired(),
    }),
    vehicleTypeIds: Yup.array()
      .of(Yup.string())
      .when("fulfillmentType", {
        is: "PICKUP",
        then: (schema) => schema.min(1, "Select at least one vehicle type"),
        otherwise: (schema) => schema,
      }),
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email"),
    phone: Yup.string()
      .matches(
        phoneRegex,
        "Phone must be +251 followed by 9 digits, starting with 9 or 7",
      )
      .required("Phone is required"),
    paymentType: Yup.string().required("Select a payment method"),
    receiptNumber: Yup.string().when("paymentType", {
      is: "direct_cash",
      then: (schema) => schema.required("Receipt number is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    bankName: Yup.string().when("paymentType", {
      is: (v: string) => v === "bank_transfer" || v === "check",
      then: (schema) => schema.required("Bank name is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    referenceNumber: Yup.string().when("paymentType", {
      is: "bank_transfer",
      then: (schema) => schema.required("Reference number is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    accountName: Yup.string().when("paymentType", {
      is: "bank_transfer",
      then: (schema) => schema.required("Account name is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    accountNumber: Yup.string().when("paymentType", {
      is: "bank_transfer",
      then: (schema) => schema.required("Account number is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    depositedAt: Yup.string().when("paymentType", {
      is: "bank_transfer",
      then: (schema) => schema.required("Deposit date is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    checkNumber: Yup.string().when("paymentType", {
      is: "check",
      then: (schema) => schema.required("Check number is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    checkIssueDate: Yup.string().when("paymentType", {
      is: "check",
      then: (schema) => schema.required("Check issue date is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    checkDueDate: Yup.string().when("paymentType", {
      is: "check",
      then: (schema) => schema.required("Check due date is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    payerName: Yup.string().when("paymentType", {
      is: "check",
      then: (schema) => schema.required("Payer name is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    couponCode: Yup.string().when("paymentType", {
      is: "credit",
      then: (schema) => schema.required("Coupon code is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    couponValidated: Yup.boolean().when("paymentType", {
      is: "credit",
      then: (schema) =>
        schema.oneOf([true], "Validate the coupon code before submitting"),
      otherwise: (schema) => schema.notRequired(),
    }),
  });
