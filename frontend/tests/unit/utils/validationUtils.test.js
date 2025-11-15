/**
 * Validation Utilities Tests
 * Package: com.hrsystem.frontend.utils.test
 * Jest test suite for validation functions
 */

import {
  validateEmail,
  validatePassword,
  validatePasswordMatch,
  validateName,
  validateLoginForm,
  validateRegistrationForm,
} from '../../src/utils/validationUtils.js';
import { AUTH_CONSTANTS } from '../../src/constants/authConstants.js';

describe('validationUtils', () => {
  // Email Validation Tests
  describe('validateEmail', () => {
    test('should return valid for correct email', () => {
      const result = validateEmail('user@example.com');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    test('should return invalid for empty email', () => {
      const result = validateEmail('');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe(AUTH_CONSTANTS.ERROR_MESSAGES.EMAIL_REQUIRED);
    });

    test('should return invalid for email without domain', () => {
      const result = validateEmail('user@');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe(AUTH_CONSTANTS.ERROR_MESSAGES.INVALID_EMAIL);
    });

    test('should return invalid for email without @', () => {
      const result = validateEmail('useremail.com');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe(AUTH_CONSTANTS.ERROR_MESSAGES.INVALID_EMAIL);
    });

    test('should handle spaces in email', () => {
      const result = validateEmail('  user@example.com  ');
      // Should still be valid after trimming during actual validation
      expect(result.isValid).toBe(true);
    });
  });

  // Password Validation Tests
  describe('validatePassword', () => {
    test('should return valid for password with 8+ characters', () => {
      const result = validatePassword('ValidPass123');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    test('should return invalid for empty password', () => {
      const result = validatePassword('');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe(AUTH_CONSTANTS.ERROR_MESSAGES.PASSWORD_REQUIRED);
    });

    test('should return invalid for password with less than 8 characters', () => {
      const result = validatePassword('Pass123');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('at least');
    });

    test('should accept password with minimum length of 8', () => {
      const result = validatePassword('Pass1234');
      expect(result.isValid).toBe(true);
    });
  });

  // Password Match Validation Tests
  describe('validatePasswordMatch', () => {
    test('should return valid when passwords match', () => {
      const result = validatePasswordMatch('ValidPass123', 'ValidPass123');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    test('should return invalid when passwords do not match', () => {
      const result = validatePasswordMatch('ValidPass123', 'ValidPass124');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe(AUTH_CONSTANTS.ERROR_MESSAGES.PASSWORDS_DONT_MATCH);
    });

    test('should return invalid for empty confirm password', () => {
      const result = validatePasswordMatch('ValidPass123', '');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe(AUTH_CONSTANTS.ERROR_MESSAGES.CONFIRM_PASSWORD_REQUIRED);
    });
  });

  // Name Validation Tests
  describe('validateName', () => {
    test('should return valid for correct name', () => {
      const result = validateName('John', 'First name');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    test('should return invalid for empty name', () => {
      const result = validateName('', 'First name');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('First name is required');
    });

    test('should return invalid for name with less than 2 characters', () => {
      const result = validateName('J', 'First name');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('at least 2 characters');
    });

    test('should return invalid for name exceeding max length', () => {
      const longName = 'A'.repeat(51);
      const result = validateName(longName, 'First name');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('cannot exceed 50 characters');
    });

    test('should accept name with exactly 50 characters', () => {
      const name = 'A'.repeat(50);
      const result = validateName(name, 'First name');
      expect(result.isValid).toBe(true);
    });
  });

  // Login Form Validation Tests
  describe('validateLoginForm', () => {
    test('should return valid for correct login data', () => {
      const formData = {
        email: 'user@example.com',
        password: 'ValidPass123',
      };
      const result = validateLoginForm(formData);
      expect(result.isValid).toBe(true);
      expect(Object.keys(result.errors).length).toBe(0);
    });

    test('should return invalid for missing email', () => {
      const formData = {
        email: '',
        password: 'ValidPass123',
      };
      const result = validateLoginForm(formData);
      expect(result.isValid).toBe(false);
      expect(result.errors.email).toBeDefined();
    });

    test('should return invalid for missing password', () => {
      const formData = {
        email: 'user@example.com',
        password: '',
      };
      const result = validateLoginForm(formData);
      expect(result.isValid).toBe(false);
      expect(result.errors.password).toBeDefined();
    });

    test('should return multiple errors for invalid data', () => {
      const formData = {
        email: 'invalid-email',
        password: 'short',
      };
      const result = validateLoginForm(formData);
      expect(result.isValid).toBe(false);
      expect(Object.keys(result.errors).length).toBeGreaterThan(1);
    });
  });

  // Registration Form Validation Tests
  describe('validateRegistrationForm', () => {
    test('should return valid for correct registration data', () => {
      const formData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'ValidPass123',
        confirmPassword: 'ValidPass123',
      };
      const result = validateRegistrationForm(formData);
      expect(result.isValid).toBe(true);
      expect(Object.keys(result.errors).length).toBe(0);
    });

    test('should return invalid for missing first name', () => {
      const formData = {
        firstName: '',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'ValidPass123',
        confirmPassword: 'ValidPass123',
      };
      const result = validateRegistrationForm(formData);
      expect(result.isValid).toBe(false);
      expect(result.errors.firstName).toBeDefined();
    });

    test('should return invalid for mismatched passwords', () => {
      const formData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'ValidPass123',
        confirmPassword: 'ValidPass124',
      };
      const result = validateRegistrationForm(formData);
      expect(result.isValid).toBe(false);
      expect(result.errors.confirmPassword).toBeDefined();
    });

    test('should return multiple errors for invalid data', () => {
      const formData = {
        firstName: '',
        lastName: '',
        email: 'invalid-email',
        password: 'short',
        confirmPassword: 'different',
      };
      const result = validateRegistrationForm(formData);
      expect(result.isValid).toBe(false);
      expect(Object.keys(result.errors).length).toBeGreaterThan(2);
    });
  });
});
