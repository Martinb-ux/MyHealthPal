/**
 * Returns true if the string is a valid email address.
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/**
 * Returns true if the string is non-empty after trimming.
 */
export function isRequired(value: string): boolean {
  return value.trim().length > 0;
}

/**
 * Returns true if the age is a realistic human age (1–120).
 */
export function isValidAge(age: number): boolean {
  return Number.isInteger(age) && age >= 1 && age <= 120;
}

/**
 * Returns true if the string meets a minimum length requirement.
 */
export function minLength(value: string, min: number): boolean {
  return value.trim().length >= min;
}

/**
 * Returns true if the string does not exceed a maximum length.
 */
export function maxLength(value: string, max: number): boolean {
  return value.trim().length <= max;
}

/**
 * Validates the user intake form fields.
 * Returns a map of field names to error messages (empty map = valid).
 */
export function validateUserForm(data: {
  firstName: string;
  lastName: string;
  email: string;
  age: string;
  gender: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!isRequired(data.firstName)) {
    errors.firstName = "First name is required.";
  }

  if (!isRequired(data.lastName)) {
    errors.lastName = "Last name is required.";
  }

  if (!isRequired(data.email)) {
    errors.email = "Email is required.";
  } else if (!isValidEmail(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  const ageNum = Number(data.age);
  if (!isRequired(data.age)) {
    errors.age = "Age is required.";
  } else if (isNaN(ageNum) || !isValidAge(ageNum)) {
    errors.age = "Please enter a valid age between 1 and 120.";
  }

  if (!isRequired(data.gender)) {
    errors.gender = "Please select a gender.";
  }

  return errors;
}
