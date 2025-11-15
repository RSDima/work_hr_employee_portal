# HR System - Frontend Application

## Project Overview

This is the frontend application for the HR Integrated Management System, built with Node.js, Express, and modern JavaScript.

## Architecture & Project Structure

```
frontend/
├── src/
│   ├── pages/                      # Page components
│   │   └── auth/
│   │       ├── LoginPage.js        # Login page component
│   │       └── RegisterPage.js     # Registration page component
│   │
│   ├── components/                 # Reusable UI components
│   │   └── auth/
│   │       └── FormComponents.js   # Shared form components
│   │
│   ├── services/                   # API and business logic services
│   │   └── AuthenticationService.js # Authentication API service
│   │
│   ├── utils/                      # Utility functions
│   │   └── validationUtils.js      # Form validation utilities
│   │
│   ├── hooks/                      # Custom React hooks (future)
│   ├── constants/                  # Application constants
│   │   └── authConstants.js        # Auth-related constants
│   │
│   └── server.js                   # Express server entry point
│
├── tests/                          # Test files
│   └── unit/
│       ├── services/               # Service tests
│       ├── components/auth/        # Component tests
│       └── utils/                  # Utility tests
│
├── public/                         # Static files
├── package.json                    # Dependencies and scripts
├── jest.config.js                  # Jest configuration
├── .babelrc                        # Babel configuration
├── .eslintrc.json                  # ESLint configuration
└── .env.example                    # Environment variables template
```

## Separation of Concerns

The project follows the principle of separation of concerns across multiple layers:

### 1. **Constants Layer** (`constants/`)
- Centralized configuration and constants
- No business logic
- Single source of truth for API endpoints, error messages, validation rules

### 2. **Utils Layer** (`utils/`)
- Pure functions for validation
- No side effects (no API calls, no state management)
- Reusable across components and services

### 3. **Services Layer** (`services/`)
- API communication
- Business logic orchestration
- Token management and interceptors
- Error handling

### 4. **Components Layer** (`components/`)
- Reusable UI components
- Presentational logic only
- Props-driven, minimal state
- No API calls directly

### 5. **Pages Layer** (`pages/`)
- High-level page components
- Container components managing state
- Coordinate between services and components
- Handle user interactions

## Naming Standards

### Package Naming
- Package format: `com.hrsystem.frontend.{layer}`
- Examples:
  - `com.hrsystem.frontend.services.AuthenticationService`
  - `com.hrsystem.frontend.pages.auth.LoginPage`
  - `com.hrsystem.frontend.utils.validationUtils`

### File Naming
- **Components**: PascalCase with `.js` extension
  - `LoginPage.js`, `FormComponents.js`
  
- **Services**: PascalCase with `Service` suffix
  - `AuthenticationService.js`
  
- **Utils**: camelCase with `Utils` suffix
  - `validationUtils.js`
  
- **Constants**: camelCase with `Constants` suffix
  - `authConstants.js`
  
- **Tests**: Same name as source file with `.test.js` suffix
  - `validationUtils.test.js`

### Code Naming
- **Classes/Services**: PascalCase
  - `AuthenticationService`, `FormValidator`
  
- **Functions**: camelCase
  - `validateEmail()`, `handleInputChange()`
  
- **Constants**: UPPER_SNAKE_CASE (in objects)
  - `AUTH_CONSTANTS.STORAGE_KEYS.ACCESS_TOKEN`
  
- **Private functions**: camelCase with leading underscore
  - `_handleError()`, `_validateForm()`

## Key Features

### 1. Authentication Service
**File**: `src/services/AuthenticationService.js`

Handles all authentication operations:
- User registration
- User login with token management
- Logout and token cleanup
- Current user retrieval
- Email verification
- Axios interceptors for token attachment and 401 handling

```javascript
// Usage
await AuthenticationService.register(userData);
await AuthenticationService.login(credentials);
AuthenticationService.logout();
const isAuthenticated = AuthenticationService.isAuthenticated();
const user = AuthenticationService.getCurrentUser();
```

### 2. Validation Utilities
**File**: `src/utils/validationUtils.js`

Pure validation functions:
- `validateEmail()` - Email format validation
- `validatePassword()` - Password strength validation
- `validatePasswordMatch()` - Password confirmation
- `validateName()` - Name field validation
- `validateLoginForm()` - Complete login form validation
- `validateRegistrationForm()` - Complete registration form validation

```javascript
// Usage
const { isValid, error } = validateEmail('user@example.com');
const validation = validateLoginForm({ email, password });
```

### 3. Form Components
**File**: `src/components/auth/FormComponents.js`

Reusable UI components:
- `FormInput` - Text/email/password input with error display
- `SubmitButton` - Submit button with loading state
- `Alert` - Error/success alert messages
- `FormContainer` - Page layout wrapper

```javascript
<FormInput
  id="email"
  type="email"
  name="Email"
  value={email}
  onChange={handleChange}
  error={emailError}
/>
```

### 4. Page Components
- **LoginPage**: Login form with email/password validation
- **RegisterPage**: Registration form with multi-field validation

## Testing

### Test Files Location
- `tests/unit/utils/` - Utility function tests
- `tests/unit/services/` - Service tests
- `tests/unit/components/auth/` - Component tests

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Test Coverage Goals
- **Utility Functions**: 90%+ coverage
- **Services**: 80%+ coverage
- **Components**: 70%+ coverage

### Sample Test
```javascript
describe('validationUtils', () => {
  describe('validateEmail', () => {
    test('should return valid for correct email', () => {
      const result = validateEmail('user@example.com');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });
  });
});
```

## Setup and Installation

### Prerequisites
- Node.js 20 LTS
- npm 10+

### Installation Steps

```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env

# 4. Configure .env file
# Update API_BASE_URL to point to your backend API

# 5. Run tests
npm test

# 6. Start development server
npm run dev
```

### Environment Variables
Create `.env` file in the root:
```
NODE_ENV=development
API_BASE_URL=http://localhost:3000
PORT=5173
```

## Dependencies

### Production Dependencies
- `express` - Web server framework
- `axios` - HTTP client for API calls
- `dotenv` - Environment variable management
- `cors` - Cross-origin resource sharing
- `morgan` - HTTP request logging

### Development Dependencies
- `jest` - Testing framework
- `babel-jest` - Babel transformer for Jest
- `@testing-library/react` - React testing utilities
- `@babel/preset-env` - Babel presets for modern JavaScript
- `@babel/preset-react` - Babel preset for React

## Development Guidelines

### Best Practices
1. **Keep components small and focused** - Each component should have a single responsibility
2. **Use pure functions** - Utility functions should not have side effects
3. **Separate API logic** - Services handle all API communication
4. **Validate early** - Validate form input before API calls
5. **Handle errors gracefully** - Provide user-friendly error messages
6. **Write tests** - Test utilities, services, and critical components
7. **Use constants** - Don't hardcode values; use constants

### Adding a New Feature

1. **Create constants** in `src/constants/`
2. **Create utilities** for validation in `src/utils/`
3. **Create services** for API calls in `src/services/`
4. **Create components** in `src/components/`
5. **Create pages** in `src/pages/`
6. **Write tests** for each layer

### Code Review Checklist
- [ ] Constants extracted to `constants/`?
- [ ] Utilities are pure functions?
- [ ] Services handle all API calls?
- [ ] Components receive data via props?
- [ ] Error handling implemented?
- [ ] Tests written and passing?
- [ ] No hardcoded values?
- [ ] Follows naming conventions?

## Error Handling

The application implements consistent error handling:

1. **Validation Errors** - Caught before API calls
2. **API Errors** - Handled by service interceptors
3. **Network Errors** - Detected and reported
4. **Authentication Errors** - Redirect to login on 401

```javascript
try {
  const result = await AuthenticationService.login(credentials);
  if (result.success) {
    // Handle success
  } else {
    // Display error message
    setAlert({ type: 'error', message: result.message });
  }
} catch (error) {
  // Handle unexpected errors
}
```

## Common Tasks

### Add New Validation Rule
```javascript
// In validationUtils.js
export const validatePhone = (phone) => {
  // Implementation
};
```

### Add New API Endpoint
```javascript
// In AuthenticationService.js
async myNewEndpoint(data) {
  try {
    const response = await apiClient.post(AUTH_CONSTANTS.ENDPOINTS.NEW_ENDPOINT, data);
    return { success: true, data: response.data };
  } catch (error) {
    return this._handleError(error);
  }
}
```

### Add New Form Component
```javascript
// In FormComponents.js
export const MyComponent = ({ prop1, prop2 }) => {
  return <div>{prop1}</div>;
};
```

## Troubleshooting

### Tests Failing
1. Clear Jest cache: `npm test -- --clearCache`
2. Check Node version: `node --version` (should be 20+)
3. Reinstall dependencies: `rm -rf node_modules && npm install`

### API Connection Issues
1. Verify `API_BASE_URL` in `.env`
2. Check backend is running
3. Check CORS configuration on backend

### Module Not Found
1. Verify correct import paths
2. Check file names match exactly (case-sensitive)
3. Ensure all dependencies are installed

## Future Enhancements

- [ ] Add React with routing (React Router)
- [ ] Implement state management (Redux/Context API)
- [ ] Add more form components
- [ ] Implement real-time notifications
- [ ] Add user profile management
- [ ] Implement role-based UI elements
- [ ] Add i18n for internationalization
- [ ] Add PWA capabilities

## License

ISC

## Contact

HR System Team
