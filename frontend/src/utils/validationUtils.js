/**
 * Validation Utilities
 * Package: com.hrsystem.frontend.utils
 * Separation of Concerns: Handles all validation logic
 */

import { AUTH_CONSTANTS } from '../constants/authConstants.js';

/**
 * Validates email format
 * @param {string} email - Email to validate
 * @returns {object} { isValid: boolean, error: string }
 */
export const validateEmail = (email) => {
  if (!email || email.trim() === '') {
    return { isValid: false, error: AUTH_CONSTANTS.ERROR_MESSAGES.EMAIL_REQUIRED };
  }

  if (!AUTH_CONSTANTS.VALIDATION.EMAIL_REGEX.test(email)) {
    return { isValid: false, error: AUTH_CONSTANTS.ERROR_MESSAGES.INVALID_EMAIL };
  }

  return { isValid: true, error: null };
};

/**
 * Validates password strength
 * @param {string} password - Password to validate
 * @returns {object} { isValid: boolean, error: string }
 */
export const validatePassword = (password) => {
  if (!password || password === '') {
    return { isValid: false, error: AUTH_CONSTANTS.ERROR_MESSAGES.PASSWORD_REQUIRED };
  }

  if (password.length < AUTH_CONSTANTS.VALIDATION.PASSWORD_MIN_LENGTH) {
    return {
      isValid: false,
      error: `Password must be at least ${AUTH_CONSTANTS.VALIDATION.PASSWORD_MIN_LENGTH} characters`,
    };
  }

  // Optional: Require complex passwords with regex
  // if (!AUTH_CONSTANTS.VALIDATION.PASSWORD_REGEX.test(password)) {
  //   return {
  //     isValid: false,
  //     error: 'Password must contain uppercase, lowercase, number, and special character',
  //   };
  // }

  return { isValid: true, error: null };
};

/**
 * Validates password confirmation match
 * @param {string} password - Original password
 * @param {string} confirmPassword - Confirmation password
 * @returns {object} { isValid: boolean, error: string }
 */
export const validatePasswordMatch = (password, confirmPassword) => {
  if (!confirmPassword || confirmPassword === '') {
    return {
      isValid: false,
      error: AUTH_CONSTANTS.ERROR_MESSAGES.CONFIRM_PASSWORD_REQUIRED,
    };
  }

  if (password !== confirmPassword) {
    return { isValid: false, error: AUTH_CONSTANTS.ERROR_MESSAGES.PASSWORDS_DONT_MATCH };
  }

  return { isValid: true, error: null };
};

/**
 * Validates name field
 * @param {string} name - Name to validate
 * @param {string} fieldName - Name of the field (e.g., "First name")
 * @returns {object} { isValid: boolean, error: string }
 */
export const validateName = (name, fieldName = 'Name') => {
  if (!name || name.trim() === '') {
    return { isValid: false, error: `${fieldName} is required` };
  }

  if (name.trim().length < AUTH_CONSTANTS.VALIDATION.NAME_MIN_LENGTH) {
    return {
      isValid: false,
      error: `${fieldName} must be at least ${AUTH_CONSTANTS.VALIDATION.NAME_MIN_LENGTH} characters`,
    };
  }

  if (name.length > AUTH_CONSTANTS.VALIDATION.NAME_MAX_LENGTH) {
    return {
      isValid: false,
      error: `${fieldName} cannot exceed ${AUTH_CONSTANTS.VALIDATION.NAME_MAX_LENGTH} characters`,
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validates login form data
 * @param {object} formData - { email, password }
 * @returns {object} { isValid: boolean, errors: object }
 */
export const validateLoginForm = (formData) => {
  const errors = {};

  const emailValidation = validateEmail(formData.email);
  if (!emailValidation.isValid) {
    errors.email = emailValidation.error;
  }

  const passwordValidation = validatePassword(formData.password);
  if (!passwordValidation.isValid) {
    errors.password = passwordValidation.error;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validates registration form data
 * @param {object} formData - { firstName, lastName, email, password, confirmPassword }
 * @returns {object} { isValid: boolean, errors: object }
 */
export const validateRegistrationForm = (formData) => {
  const errors = {};

  const firstNameValidation = validateName(formData.firstName, 'First name');
  if (!firstNameValidation.isValid) {
    errors.firstName = firstNameValidation.error;
  }

  const lastNameValidation = validateName(formData.lastName, 'Last name');
  if (!lastNameValidation.isValid) {
    errors.lastName = lastNameValidation.error;
  }

  const emailValidation = validateEmail(formData.email);
  if (!emailValidation.isValid) {
    errors.email = emailValidation.error;
  }

  const passwordValidation = validatePassword(formData.password);
  if (!passwordValidation.isValid) {
    errors.password = passwordValidation.error;
  }

  const passwordMatchValidation = validatePasswordMatch(
    formData.password,
    formData.confirmPassword
  );
  if (!passwordMatchValidation.isValid) {
    errors.confirmPassword = passwordMatchValidation.error;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
