/**
 * Registration Page Component
 * Package: com.hrsystem.frontend.pages.auth
 * Separation of Concerns: Handles registration form UI and state
 */

import { useState, useCallback } from 'react';
import AuthenticationService from '../../services/AuthenticationService.js';
import { validateRegistrationForm } from '../../utils/validationUtils.js';
import { FormInput, SubmitButton, Alert, FormContainer } from '../../components/auth/FormComponents.js';

const RegisterPage = ({ onRegistrationSuccess = null }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const [termsAccepted, setTermsAccepted] = useState(false);

  /**
   * Handle input field changes
   * Clear error for that field when user starts typing
   */
  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  }, [errors]);

  /**
   * Handle checkbox change for terms acceptance
   */
  const handleTermsChange = useCallback((e) => {
    setTermsAccepted(e.target.checked);
    if (e.target.checked && errors.terms) {
      setErrors((prev) => ({
        ...prev,
        terms: null,
      }));
    }
  }, [errors]);

  /**
   * Validate entire form
   */
  const validateForm = useCallback(() => {
    const validation = validateRegistrationForm(formData);
    
    if (!termsAccepted) {
      validation.errors.terms = 'You must accept the terms and conditions';
      validation.isValid = false;
    }

    if (!validation.isValid) {
      setErrors(validation.errors);
      return false;
    }
    setErrors({});
    return true;
  }, [formData, termsAccepted]);

  /**
   * Handle form submission
   */
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      // Validate form
      if (!validateForm()) {
        return;
      }

      setIsLoading(true);
      setAlert(null);

      try {
        const result = await AuthenticationService.register({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          password: formData.password,
        });

        if (result.success) {
          setAlert({
            type: 'success',
            message: result.message,
          });

          // Reset form
          setFormData({
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            confirmPassword: '',
          });
          setTermsAccepted(false);

          // Call callback if provided
          if (onRegistrationSuccess) {
            onRegistrationSuccess(result);
          } else {
            // Redirect to login after 2 seconds
            setTimeout(() => {
              window.location.href = '/login';
            }, 2000);
          }
        } else {
          setAlert({
            type: 'error',
            message: result.message,
          });
        }
      } catch (error) {
        console.error('Registration error:', error);
        setAlert({
          type: 'error',
          message: 'An unexpected error occurred. Please try again.',
        });
      } finally {
        setIsLoading(false);
      }
    },
    [formData, validateForm, termsAccepted, onRegistrationSuccess]
  );

  return (
    <FormContainer
      title="Create Account"
      subtitle="Join us today. Sign up to get started."
      onSubmit={handleSubmit}
    >
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      <FormInput
        id="firstName"
        type="text"
        name="First Name"
        value={formData.firstName}
        placeholder="John"
        onChange={handleInputChange}
        error={errors.firstName}
        disabled={isLoading}
        autoComplete="given-name"
      />

      <FormInput
        id="lastName"
        type="text"
        name="Last Name"
        value={formData.lastName}
        placeholder="Doe"
        onChange={handleInputChange}
        error={errors.lastName}
        disabled={isLoading}
        autoComplete="family-name"
      />

      <FormInput
        id="email"
        type="email"
        name="Email"
        value={formData.email}
        placeholder="you@example.com"
        onChange={handleInputChange}
        error={errors.email}
        disabled={isLoading}
        autoComplete="email"
      />

      <FormInput
        id="password"
        type="password"
        name="Password"
        value={formData.password}
        placeholder="••••••••"
        onChange={handleInputChange}
        error={errors.password}
        disabled={isLoading}
        autoComplete="new-password"
      />

      <FormInput
        id="confirmPassword"
        type="password"
        name="Confirm Password"
        value={formData.confirmPassword}
        placeholder="••••••••"
        onChange={handleInputChange}
        error={errors.confirmPassword}
        disabled={isLoading}
        autoComplete="new-password"
      />

      <div className="mb-4">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={handleTermsChange}
            disabled={isLoading}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            aria-label="Accept terms and conditions"
          />
          <span className="ml-2 text-sm text-gray-700">
            I agree to the{' '}
            <a href="/terms" className="text-blue-600 hover:text-blue-700">
              terms and conditions
            </a>
          </span>
        </label>
        {errors.terms && (
          <p className="mt-1 text-sm text-red-600">{errors.terms}</p>
        )}
      </div>

      <SubmitButton text="Create Account" isLoading={isLoading} disabled={isLoading} />

      <div className="mt-4 text-center">
        <p className="text-gray-600 text-sm">
          Already have an account?{' '}
          <a href="/login" className="text-blue-600 hover:text-blue-700 font-semibold">
            Login
          </a>
        </p>
      </div>
    </FormContainer>
  );
};

export default RegisterPage;
