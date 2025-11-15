/**
 * Authentication API Service
 * Package: com.hrsystem.frontend.services
 * Separation of Concerns: Handles all authentication API calls
 */

import axios from 'axios';
import { AUTH_CONSTANTS } from '../constants/authConstants.js';

/**
 * Creates axios instance with base configuration
 * @returns {AxiosInstance}
 */
const createApiClient = () => {
  const baseURL = process.env.API_BASE_URL || 'http://localhost:3000';

  const client = axios.create({
    baseURL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Add request interceptor to attach token
  client.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem(AUTH_CONSTANTS.STORAGE_KEYS.ACCESS_TOKEN);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Add response interceptor for error handling
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        // Handle unauthorized - redirect to login
        localStorage.clear();
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );

  return client;
};

const apiClient = createApiClient();

/**
 * Authentication API Service
 * Handles all authentication-related API operations
 */
class AuthenticationService {
  /**
   * Register a new user
   * @param {object} userData - { firstName, lastName, email, password }
   * @returns {Promise<object>} { success: boolean, message: string, userId?: string }
   * @throws {Error} Registration error
   */
  async register(userData) {
    try {
      const response = await apiClient.post(AUTH_CONSTANTS.ENDPOINTS.REGISTER, {
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        password: userData.password,
      });

      if (response.status === 201 || response.status === 200) {
        return {
          success: true,
          message: response.data.message || AUTH_CONSTANTS.SUCCESS_MESSAGES.REGISTRATION_SUCCESS,
          userId: response.data.userId,
        };
      }

      return {
        success: false,
        message: response.data.message || AUTH_CONSTANTS.ERROR_MESSAGES.UNEXPECTED_ERROR,
      };
    } catch (error) {
      return this._handleError(error);
    }
  }

  /**
   * Login user
   * @param {object} credentials - { email, password }
   * @returns {Promise<object>} { success: boolean, message: string, token?: string }
   * @throws {Error} Login error
   */
  async login(credentials) {
    try {
      const response = await apiClient.post(AUTH_CONSTANTS.ENDPOINTS.LOGIN, {
        email: credentials.email,
        password: credentials.password,
      });

      if (response.status === 200) {
        // Store tokens
        localStorage.setItem(
          AUTH_CONSTANTS.STORAGE_KEYS.ACCESS_TOKEN,
          response.data.accessToken
        );
        localStorage.setItem(
          AUTH_CONSTANTS.STORAGE_KEYS.REFRESH_TOKEN,
          response.data.refreshToken
        );

        // Store user info
        localStorage.setItem(AUTH_CONSTANTS.STORAGE_KEYS.USER_ID, response.data.userId);
        localStorage.setItem(AUTH_CONSTANTS.STORAGE_KEYS.USER_EMAIL, response.data.email);
        localStorage.setItem(AUTH_CONSTANTS.STORAGE_KEYS.USER_ROLE, response.data.role);

        return {
          success: true,
          message: AUTH_CONSTANTS.SUCCESS_MESSAGES.LOGIN_SUCCESS,
          token: response.data.accessToken,
          user: {
            id: response.data.userId,
            email: response.data.email,
            role: response.data.role,
          },
        };
      }

      return {
        success: false,
        message: response.data.message || AUTH_CONSTANTS.ERROR_MESSAGES.UNEXPECTED_ERROR,
      };
    } catch (error) {
      return this._handleError(error);
    }
  }

  /**
   * Logout user
   * @returns {Promise<void>}
   */
  async logout() {
    try {
      await apiClient.post(AUTH_CONSTANTS.ENDPOINTS.LOGOUT);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.clear();
    }
  }

  /**
   * Verify email token
   * @param {string} token - Email verification token
   * @returns {Promise<object>} { success: boolean, message: string }
   */
  async verifyEmail(token) {
    try {
      const response = await apiClient.post(AUTH_CONSTANTS.ENDPOINTS.VERIFY_EMAIL, { token });

      return {
        success: true,
        message: response.data.message || 'Email verified successfully',
      };
    } catch (error) {
      return this._handleError(error);
    }
  }

  /**
   * Check if user is authenticated
   * @returns {boolean}
   */
  isAuthenticated() {
    return !!localStorage.getItem(AUTH_CONSTANTS.STORAGE_KEYS.ACCESS_TOKEN);
  }

  /**
   * Get current user from storage
   * @returns {object|null}
   */
  getCurrentUser() {
    if (!this.isAuthenticated()) {
      return null;
    }

    return {
      id: localStorage.getItem(AUTH_CONSTANTS.STORAGE_KEYS.USER_ID),
      email: localStorage.getItem(AUTH_CONSTANTS.STORAGE_KEYS.USER_EMAIL),
      role: localStorage.getItem(AUTH_CONSTANTS.STORAGE_KEYS.USER_ROLE),
    };
  }

  /**
   * Handle API errors
   * @private
   * @param {Error} error - Error object
   * @returns {object} { success: false, message: string }
   */
  _handleError(error) {
    if (error.response?.status === 409) {
      return {
        success: false,
        message: error.response.data.message || AUTH_CONSTANTS.ERROR_MESSAGES.EMAIL_EXISTS,
      };
    }

    if (error.response?.status === 401 || error.response?.status === 403) {
      return {
        success: false,
        message: AUTH_CONSTANTS.ERROR_MESSAGES.INVALID_CREDENTIALS,
      };
    }

    if (error.response?.status === 400) {
      return {
        success: false,
        message: error.response.data.message || AUTH_CONSTANTS.ERROR_MESSAGES.UNEXPECTED_ERROR,
      };
    }

    if (error.code === 'ERR_NETWORK') {
      return {
        success: false,
        message: AUTH_CONSTANTS.ERROR_MESSAGES.NETWORK_ERROR,
      };
    }

    return {
      success: false,
      message: AUTH_CONSTANTS.ERROR_MESSAGES.UNEXPECTED_ERROR,
    };
  }
}

export default new AuthenticationService();
