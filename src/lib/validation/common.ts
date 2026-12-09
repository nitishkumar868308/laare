
import * as Yup from "yup";

export const requiredString = (fieldName: string) =>
    Yup.string().trim().required(`${fieldName} is required`);

export const emailValidation = Yup.string()
    .trim()
    .email("Please enter a valid email address")
    .required("Email is required");

export const kenyaPhoneValidation = Yup.string()
    .trim()
    .matches(
        /^(?:\+254|254|0)[17]\d{8}$/,
        "Enter a valid Kenyan phone number"
    )
    .required("Phone number is required");

export const passwordValidation = Yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Include at least one uppercase letter")
    .matches(/[a-z]/, "Include at least one lowercase letter")
    .matches(/[0-9]/, "Include at least one number")
    .required("Password is required");

export const positiveNumber = (fieldName: string) =>
    Yup.number()
        .transform((value, originalValue) =>
            originalValue === "" || originalValue === null ? undefined : value
        )
        .typeError(`${fieldName} must be a number`)
        .min(0, `${fieldName} cannot be negative`)
        .required(`${fieldName} is required`);

export const positiveInteger = (fieldName: string) =>
    Yup.number()
        .transform((value, originalValue) =>
            originalValue === "" || originalValue === null ? undefined : value
        )
        .typeError(`${fieldName} must be a number`)
        .integer(`${fieldName} must be a whole number`)
        .min(0, `${fieldName} cannot be negative`)
        .required(`${fieldName} is required`);
