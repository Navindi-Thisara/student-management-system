
import type { StudentFormData } from "../types/Student";
import { parsePhoneNumberFromString } from "libphonenumber-js";

export type FormErrors = Partial<
  Record<keyof StudentFormData, string>
>;

export const validateStudent = (
  data: StudentFormData
): FormErrors => {
  const errors: FormErrors = {};

  // 1. Student ID validation
  if (!data.studentId.trim()) {
    errors.studentId = "Student ID is required";
  } else if (!/^[A-Za-z0-9-]+$/.test(data.studentId.trim())) {
    errors.studentId =
      "Use only letters, numbers and hyphens";
  }

  // 2. Full name validation
  // Allows Unicode letters and spaces only.
  // Rejects numbers, underscores and special characters.
  const nameRegex = /^[\p{L}\p{M}]+(?:\s+[\p{L}\p{M}]+)*$/u;

  if (!data.fullName.trim()) {
    errors.fullName = "Full name is required";
  } else if (!nameRegex.test(data.fullName.trim())) {
    errors.fullName =
      "Name can contain letters and spaces only";
  } else if (
    data.fullName.trim().replace(/\s/g, "").length < 3
  ) {
    errors.fullName =
      "Name must contain at least 3 letters";
  }

  // 3. Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!data.email.trim()) {
    errors.email = "Email address is required";
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = "Enter a valid email address";
  }

  // 4. International phone number validation
  // Examples:
  // Sri Lanka: +94 77 123 4567
  // India:     +91 98765 43210
  // USA:       +1 213 373 4253
  // UK:        +44 7911 123456

  if (!data.phone.trim()) {
    errors.phone = "Phone number is required";
  } else {
    try {
      const phoneNumber = parsePhoneNumberFromString(
        data.phone.trim()
      );

      if (!phoneNumber || !phoneNumber.isValid()) {
        errors.phone =
          "Enter a valid international number with country code (e.g. +94 77 123 4567)";
      }
    } catch {
      errors.phone = "Enter a valid international phone number";
    }
  }

  // 5. Gender validation
  if (!["Male", "Female", "Other"].includes(data.gender)) {
    errors.gender = "Please select a valid gender";
  }

  // 6. Date of birth validation
  if (!data.dateOfBirth) {
    errors.dateOfBirth = "Date of birth is required";
  } else {
    const dob = new Date(`${data.dateOfBirth}T00:00:00`);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(dob.getTime())) {
      errors.dateOfBirth = "Enter a valid date";
    } else if (dob >= today) {
      errors.dateOfBirth =
        "Date of birth must be in the past";
    }
  }

  // 7. Course validation
  const validCourses = [
    "Software Engineering",
    "Computer Science",
    "Information Technology",
    "Computer Engineering",
    "Data Science",
    "Business Management",
  ];

  if (!validCourses.includes(data.course)) {
    errors.course = "Please select a valid course";
  }

  // 8. Address validation
  if (!data.address.trim()) {
    errors.address = "Address is required";
  } else if (data.address.trim().length < 5) {
    errors.address =
      "Address must contain at least 5 characters";
  }

  return errors;
};
