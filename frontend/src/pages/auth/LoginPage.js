/**
 * Login Page Component
 * Package: com.hrsystem.frontend.pages.auth
 * Separation of Concerns: Handles login form UI and state
 */

import { useState, useCallback } from 'react';
import AuthenticationService from '../../services/AuthenticationService.js';
import { validateLoginForm } from '../../utils/validationUtils.js';
import { FormInput, SubmitButton, Alert, FormContainer } from '../../components/auth/FormComponents.js';

const LoginPage = ({ onLoginSuccess = null }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState(null);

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
   * Validate entire form
   */
  const validateForm = useCallback(() => {
    const validation = validateLoginForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return false;
    }
    setErrors({});
    return true;
  }, [formData]);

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
        const result = await AuthenticationService.login(formData);

        if (result.success) {
          setAlert({
            type: 'success',
            message: result.message,
          });

          // Call callback if provided
          if (onLoginSuccess) {
            onLoginSuccess(result.user);
          } else {
            // Redirect to dashboard after 1 second
            setTimeout(() => {
              window.location.href = '/dashboard';
            }, 1000);
          }
        } else {
          setAlert({
            type: 'error',
            message: result.message,
          });
        }
      } catch (error) {
        console.error('Login error:', error);
        setAlert({
          type: 'error',
          message: 'An unexpected error occurred. Please try again.',
        });
      } finally {
        setIsLoading(false);
      }
    },
    [formData, validateForm, onLoginSuccess]
  );

  return (
    <FormContainer
      title="Login"
      subtitle="Welcome back. Sign in to your account."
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
        autoComplete="current-password"
      />

      <SubmitButton text="Sign In" isLoading={isLoading} disabled={isLoading} />

      <div className="mt-4 text-center">
        <p className="text-gray-600 text-sm">
          Don't have an account?{' '}
          <a href="/register" className="text-blue-600 hover:text-blue-700 font-semibold">
            Register
          </a>
        </p>
      </div>

      <div className="mt-2 text-center">
        <a href="/forgot-password" className="text-blue-600 hover:text-blue-700 text-sm">
          Forgot password?
        </a>
      </div>
    </FormContainer>
  );
};

export default LoginPage;
