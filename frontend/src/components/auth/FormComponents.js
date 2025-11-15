/**
 * Form Input Component
 * Package: com.hrsystem.frontend.components.auth
 * Reusable input field with validation display
 */

export const FormInput = ({
  id,
  type = 'text',
  name,
  value,
  placeholder,
  onChange,
  onBlur,
  error,
  disabled = false,
  autoComplete = 'off',
}) => {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {name}
      </label>
      <input
        id={id}
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        autoComplete={autoComplete}
        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-colors
          ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
          ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
        `}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};

/**
 * Submit Button Component
 * Reusable button with loading state
 */
export const SubmitButton = ({ text, isLoading = false, disabled = false, onClick = null }) => {
  return (
    <button
      type="submit"
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`w-full py-2 px-4 rounded-lg font-semibold text-white transition-colors
        ${disabled || isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}
      `}
    >
      {isLoading ? (
        <span className="flex items-center justify-center">
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Loading...
        </span>
      ) : (
        text
      )}
    </button>
  );
};

/**
 * Alert Component
 * Displays error or success messages
 */
export const Alert = ({ type = 'error', message, onClose = null }) => {
  if (!message) return null;

  const bgColor = type === 'error' ? 'bg-red-50' : 'bg-green-50';
  const borderColor = type === 'error' ? 'border-red-200' : 'border-green-200';
  const textColor = type === 'error' ? 'text-red-700' : 'text-green-700';

  return (
    <div
      className={`mb-4 p-4 border rounded-lg ${bgColor} ${borderColor} ${textColor}`}
      role="alert"
    >
      <div className="flex justify-between items-start">
        <p className="text-sm">{message}</p>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-4 font-bold text-lg"
            aria-label="Close alert"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

/**
 * Form Container Component
 * Wraps form with standard styling
 */
export const FormContainer = ({ children, onSubmit, title, subtitle = null }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">{title}</h1>
        {subtitle && <p className="text-center text-gray-600 text-sm mb-6">{subtitle}</p>}
        <form onSubmit={onSubmit}>{children}</form>
      </div>
    </div>
  );
};
