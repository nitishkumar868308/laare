
import * as Yup from "yup";
import {
    emailValidation,
    kenyaPhoneValidation,
    passwordValidation,
    positiveInteger,
    positiveNumber,
    requiredString,
} from "./common";

export const loginSchema = Yup.object({
    email: emailValidation,
    password: Yup.string().required("Password is required"),
});

export const registerSchema = Yup.object({
    fullName: requiredString("Full name").min(
        2,
        "Name must contain at least 2 characters"
    ),
    email: emailValidation,
    phone: kenyaPhoneValidation,
    password: passwordValidation,
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match")
        .required("Please confirm your password"),
});

export const medicineSchema = Yup.object({
    name: requiredString("Medicine name"),
    genericName: Yup.string().trim(),
    sku: requiredString("SKU"),
    category: requiredString("Category"),
    manufacturer: Yup.string().trim(),
    unit: requiredString("Unit"),
    costPrice: positiveNumber("Cost price"),
    sellingPrice: positiveNumber("Selling price"),
    quantity: positiveInteger("Quantity"),
    reorderLevel: positiveInteger("Reorder level"),
    expiryDate: Yup.string().nullable(),
    description: Yup.string().trim(),
}).test(
    "selling-price-check",
    "Selling price should be greater than or equal to cost price",
    (value) => {
        if (
            value?.costPrice === undefined ||
            value?.sellingPrice === undefined
        ) {
            return true;
        }

        return value.sellingPrice >= value.costPrice;
    }
);

export const supplierSchema = Yup.object({
    name: requiredString("Supplier name"),
    contactPerson: requiredString("Contact person"),
    phone: kenyaPhoneValidation,
    email: Yup.string()
        .trim()
        .email("Please enter a valid email address")
        .nullable()
        .transform((value) => (value === "" ? null : value)),
    address: requiredString("Address"),
    kraPin: Yup.string().trim(),
});

export const customerSchema = Yup.object({
    fullName: requiredString("Customer name"),
    phone: kenyaPhoneValidation,
    email: Yup.string()
        .trim()
        .email("Please enter a valid email address")
        .nullable()
        .transform((value) => (value === "" ? null : value)),
    address: Yup.string().trim(),
});

export const expenseSchema = Yup.object({
    title: requiredString("Expense title"),
    category: requiredString("Expense category"),
    amount: positiveNumber("Amount"),
    date: requiredString("Date"),
    paymentMethod: Yup.string()
        .oneOf(["cash", "card", "mpesa", "bank"], "Select a valid payment method")
        .required("Payment method is required"),
    notes: Yup.string().trim(),
});

export const profileSchema = Yup.object({
    fullName: requiredString("Full name").min(
        2,
        "Name must contain at least 2 characters"
    ),
    phone: kenyaPhoneValidation,
});
