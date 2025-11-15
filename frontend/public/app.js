// ==========================================
// HR System Frontend - Authentication App
// ==========================================

// ==========================================
// CONSTANTS LAYER
// ==========================================
const authConstants = {
  API_BASE_URL: 'http://localhost:3000/api',
  STORAGE_KEYS: {
    ACCESS_TOKEN: 'access_token',
    REFRESH_TOKEN: 'refresh_token',
    USER_INFO: 'user_info',
  },
  MESSAGES: {
    REGISTRATION_SUCCESS: 'Registration successful! Please log in.',
    LOGIN_SUCCESS: 'Login successful! Welcome.',
    LOGOUT_SUCCESS: 'You have been logged out.',
    INVALID_CREDENTIALS: 'Invalid email or password.',
    EMAIL_EXISTS: 'Email already registered.',
    NETWORK_ERROR: 'Network error. Please try again later.',
    UNEXPECTED_ERROR: 'An unexpected error occurred.',
  },
  VALIDATION_RULES: {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PASSWORD_MIN_LENGTH: 8,
    NAME_MIN_LENGTH: 2,
    NAME_MAX_LENGTH: 50,
  },
};

// ==========================================
// UTILS LAYER - Validation Functions
// ==========================================
const validationUtils = {
  validateEmail: (email) => {
    if (!email) return { isValid: false, error: 'Email is required' };
    if (!authConstants.VALIDATION_RULES.EMAIL_REGEX.test(email)) {
      return { isValid: false, error: 'Please enter a valid email address' };
    }
    return { isValid: true, error: '' };
  },

  validatePassword: (password) => {
    if (!password) return { isValid: false, error: 'Password is required' };
    if (password.length < authConstants.VALIDATION_RULES.PASSWORD_MIN_LENGTH) {
      return {
        isValid: false,
        error: `Password must be at least ${authConstants.VALIDATION_RULES.PASSWORD_MIN_LENGTH} characters`,
      };
    }
    return { isValid: true, error: '' };
  },

  validatePasswordMatch: (password, confirmPassword) => {
    if (password !== confirmPassword) {
      return { isValid: false, error: 'Passwords do not match' };
    }
    return { isValid: true, error: '' };
  },

  validateName: (name) => {
    if (!name) return { isValid: false, error: 'Name is required' };
    if (name.length < authConstants.VALIDATION_RULES.NAME_MIN_LENGTH) {
      return { isValid: false, error: `Name must be at least ${authConstants.VALIDATION_RULES.NAME_MIN_LENGTH} characters` };
    }
    if (name.length > authConstants.VALIDATION_RULES.NAME_MAX_LENGTH) {
      return { isValid: false, error: `Name must be at most ${authConstants.VALIDATION_RULES.NAME_MAX_LENGTH} characters` };
    }
    return { isValid: true, error: '' };
  },

  validateLoginForm: (formData) => {
    const errors = {};
    const emailValidation = validationUtils.validateEmail(formData.email);
    if (!emailValidation.isValid) errors.email = emailValidation.error;

    const passwordValidation = validationUtils.validatePassword(formData.password);
    if (!passwordValidation.isValid) errors.password = passwordValidation.error;

    return { isValid: Object.keys(errors).length === 0, errors };
  },

  validateRegistrationForm: (formData) => {
    const errors = {};

    const firstNameValidation = validationUtils.validateName(formData.firstName);
    if (!firstNameValidation.isValid) errors.firstName = firstNameValidation.error;

    const lastNameValidation = validationUtils.validateName(formData.lastName);
    if (!lastNameValidation.isValid) errors.lastName = lastNameValidation.error;

    const emailValidation = validationUtils.validateEmail(formData.email);
    if (!emailValidation.isValid) errors.email = emailValidation.error;

    const passwordValidation = validationUtils.validatePassword(formData.password);
    if (!passwordValidation.isValid) errors.password = passwordValidation.error;

    const confirmPasswordValidation = validationUtils.validatePasswordMatch(
      formData.password,
      formData.confirmPassword
    );
    if (!confirmPasswordValidation.isValid) errors.confirmPassword = confirmPasswordValidation.error;

    return { isValid: Object.keys(errors).length === 0, errors };
  },
};

// ==========================================
// SERVICES LAYER - Authentication Service
// ==========================================
class AuthenticationService {
  constructor() {
    this.baseURL = authConstants.API_BASE_URL;
  }

  async register(userData) {
    try {
      const response = await fetch(`${this.baseURL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || authConstants.MESSAGES.UNEXPECTED_ERROR);
      }

      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: error.message };
    }
  }

  async login(credentials) {
    try {
      const response = await fetch(`${this.baseURL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || authConstants.MESSAGES.UNEXPECTED_ERROR);
      }

      const data = await response.json();
      this.storeTokens(data);
      return { success: true, data };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error.message };
    }
  }

  storeTokens(authData) {
    if (authData.accessToken) {
      localStorage.setItem(authConstants.STORAGE_KEYS.ACCESS_TOKEN, authData.accessToken);
    }
    if (authData.refreshToken) {
      localStorage.setItem(authConstants.STORAGE_KEYS.REFRESH_TOKEN, authData.refreshToken);
    }
    if (authData.userId) {
      localStorage.setItem(
        authConstants.STORAGE_KEYS.USER_INFO,
        JSON.stringify({ userId: authData.userId, email: authData.email, role: authData.role })
      );
    }
  }

  getToken() {
    return localStorage.getItem(authConstants.STORAGE_KEYS.ACCESS_TOKEN);
  }

  isAuthenticated() {
    return !!this.getToken();
  }

  logout() {
    localStorage.removeItem(authConstants.STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(authConstants.STORAGE_KEYS.REFRESH_TOKEN);
    localStorage.removeItem(authConstants.STORAGE_KEYS.USER_INFO);
  }
}

const authService = new AuthenticationService();

// ==========================================
// UI COMPONENTS
// ==========================================
class UIRenderer {
  static showAlert(message, type = 'error') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert ${type}`;
    alertDiv.innerHTML = `
      <strong>${type === 'error' ? '❌' : '✅'}</strong> ${message}
    `;
    const content = document.getElementById('app-content');
    content.insertBefore(alertDiv, content.firstChild);

    if (type === 'success') {
      setTimeout(() => alertDiv.remove(), 3000);
    }
  }

  static renderLoginPage() {
    const content = document.getElementById('app-content');
    content.innerHTML = `
      <form id="login-form">
        <div class="form-group">
          <label for="email">Email Address</label>
          <input type="email" id="email" name="email" placeholder="john@example.com" required>
          <small style="color: #c33; display: none;" id="email-error"></small>
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input type="password" id="password" name="password" placeholder="••••••••" required>
          <small style="color: #c33; display: none;" id="password-error"></small>
        </div>

        <button type="submit" id="login-btn">Sign In</button>
      </form>

      <div class="toggle-link">
        Don't have an account? <span class="link" onclick="UIRenderer.showRegisterPage()">Create one</span>
      </div>
    `;

    document.getElementById('login-form').addEventListener('submit', UIRenderer.handleLogin);
  }

  static renderRegisterPage() {
    const content = document.getElementById('app-content');
    content.innerHTML = `
      <form id="register-form">
        <div class="form-group">
          <label for="firstName">First Name</label>
          <input type="text" id="firstName" name="firstName" placeholder="John" required>
          <small style="color: #c33; display: none;" id="firstName-error"></small>
        </div>

        <div class="form-group">
          <label for="lastName">Last Name</label>
          <input type="text" id="lastName" name="lastName" placeholder="Doe" required>
          <small style="color: #c33; display: none;" id="lastName-error"></small>
        </div>

        <div class="form-group">
          <label for="email">Email Address</label>
          <input type="email" id="email" name="email" placeholder="john@example.com" required>
          <small style="color: #c33; display: none;" id="email-error"></small>
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input type="password" id="password" name="password" placeholder="••••••••" required>
          <small style="color: #c33; display: none;" id="password-error"></small>
        </div>

        <div class="form-group">
          <label for="confirmPassword">Confirm Password</label>
          <input type="password" id="confirmPassword" name="confirmPassword" placeholder="••••••••" required>
          <small style="color: #c33; display: none;" id="confirmPassword-error"></small>
        </div>

        <div class="checkbox-group">
          <input type="checkbox" id="terms" name="terms" required>
          <label for="terms" class="checkbox-label">I agree to the Terms of Service</label>
        </div>

        <button type="submit" id="register-btn">Create Account</button>
      </form>

      <div class="toggle-link">
        Already have an account? <span class="link" onclick="UIRenderer.showLoginPage()">Sign in</span>
      </div>
    `;

    document.getElementById('register-form').addEventListener('submit', UIRenderer.handleRegister);
  }

  static async handleLogin(e) {
    e.preventDefault();
    const formData = {
      email: document.getElementById('email').value,
      password: document.getElementById('password').value,
    };

    // Validate
    const validation = validationUtils.validateLoginForm(formData);
    if (!validation.isValid) {
      Object.keys(validation.errors).forEach((field) => {
        const errorElement = document.getElementById(`${field}-error`);
        if (errorElement) {
          errorElement.textContent = validation.errors[field];
          errorElement.style.display = 'block';
        }
      });
      return;
    }

    // Clear errors
    document.querySelectorAll('small[id$="-error"]').forEach((el) => {
      el.style.display = 'none';
    });

    // Submit
    const btn = document.getElementById('login-btn');
    btn.disabled = true;
    btn.textContent = 'Signing in...';

    const result = await authService.login(formData);

    if (result.success) {
      UIRenderer.showAlert(authConstants.MESSAGES.LOGIN_SUCCESS, 'success');
      setTimeout(() => UIRenderer.renderDashboard(), 2000);
    } else {
      UIRenderer.showAlert(result.error || authConstants.MESSAGES.UNEXPECTED_ERROR);
    }

    btn.disabled = false;
    btn.textContent = 'Sign In';
  }

  static async handleRegister(e) {
    e.preventDefault();
    const formData = {
      firstName: document.getElementById('firstName').value,
      lastName: document.getElementById('lastName').value,
      email: document.getElementById('email').value,
      password: document.getElementById('password').value,
      confirmPassword: document.getElementById('confirmPassword').value,
    };

    // Validate
    const validation = validationUtils.validateRegistrationForm(formData);
    if (!validation.isValid) {
      Object.keys(validation.errors).forEach((field) => {
        const errorElement = document.getElementById(`${field}-error`);
        if (errorElement) {
          errorElement.textContent = validation.errors[field];
          errorElement.style.display = 'block';
        }
      });
      return;
    }

    // Clear errors
    document.querySelectorAll('small[id$="-error"]').forEach((el) => {
      el.style.display = 'none';
    });

    // Submit
    const btn = document.getElementById('register-btn');
    btn.disabled = true;
    btn.textContent = 'Creating account...';

    const result = await authService.register(formData);

    if (result.success) {
      UIRenderer.showAlert(authConstants.MESSAGES.REGISTRATION_SUCCESS, 'success');
      setTimeout(() => UIRenderer.showLoginPage(), 2000);
    } else {
      UIRenderer.showAlert(result.error || authConstants.MESSAGES.UNEXPECTED_ERROR);
    }

    btn.disabled = false;
    btn.textContent = 'Create Account';
  }

  static renderDashboard() {
    const userInfo = JSON.parse(localStorage.getItem(authConstants.STORAGE_KEYS.USER_INFO) || '{}');
    const content = document.getElementById('app-content');
    content.innerHTML = `
      <div style="text-align: center;">
        <div style="font-size: 48px; margin-bottom: 20px;">✅</div>
        <h2>Welcome!</h2>
        <p style="color: #666; margin: 20px 0;">You are logged in</p>
        
        <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: left;">
          <p><strong>Email:</strong> ${userInfo.email || 'N/A'}</p>
          <p><strong>Role:</strong> ${userInfo.role || 'N/A'}</p>
          <p><strong>Token:</strong> ${authService.getToken().substring(0, 20)}...</p>
        </div>

        <button onclick="UIRenderer.logout()" style="background: #dc3545;">Logout</button>
      </div>
    `;
  }

  static logout() {
    authService.logout();
    UIRenderer.showAlert(authConstants.MESSAGES.LOGOUT_SUCCESS, 'success');
    setTimeout(() => UIRenderer.showLoginPage(), 1000);
  }

  static showLoginPage() {
    const container = document.querySelector('.container h1');
    if (container) {
      container.textContent = 'Welcome to HR System';
    }
    UIRenderer.renderLoginPage();
  }

  static showRegisterPage() {
    const container = document.querySelector('.container h1');
    if (container) {
      container.textContent = 'Create Account';
    }
    UIRenderer.renderRegisterPage();
  }
}

// ==========================================
// APPLICATION INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  if (authService.isAuthenticated()) {
    UIRenderer.renderDashboard();
  } else {
    UIRenderer.renderLoginPage();
  }
});
