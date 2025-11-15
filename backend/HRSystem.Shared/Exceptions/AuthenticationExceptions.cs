using System;

/// <summary>
/// Custom exception for authentication-related errors
/// Package: com.hrsystem.backend.shared.exceptions
/// </summary>
namespace HRSystem.Shared.Exceptions
{
    public class AuthenticationException : Exception
    {
        /// <summary>
        /// Initializes a new instance of the AuthenticationException class
        /// </summary>
        /// <param name="message">Exception message</param>
        public AuthenticationException(string message) : base(message)
        {
        }

        /// <summary>
        /// Initializes a new instance of the AuthenticationException class
        /// </summary>
        /// <param name="message">Exception message</param>
        /// <param name="innerException">Inner exception</param>
        public AuthenticationException(string message, Exception innerException)
            : base(message, innerException)
        {
        }
    }

    /// <summary>
    /// Exception thrown when user with email already exists
    /// </summary>
    public class EmailAlreadyExistsException : AuthenticationException
    {
        public EmailAlreadyExistsException(string email)
            : base($"User with email '{email}' already exists.")
        {
        }
    }

    /// <summary>
    /// Exception thrown when credentials are invalid
    /// </summary>
    public class InvalidCredentialsException : AuthenticationException
    {
        public InvalidCredentialsException()
            : base("Invalid email or password.")
        {
        }
    }

    /// <summary>
    /// Exception thrown when user is not found
    /// </summary>
    public class UserNotFoundException : AuthenticationException
    {
        public UserNotFoundException(string userId)
            : base($"User with ID '{userId}' not found.")
        {
        }
    }

    /// <summary>
    /// Exception thrown for validation errors
    /// </summary>
    public class ValidationException : Exception
    {
        /// <summary>
        /// Gets the validation errors dictionary
        /// </summary>
        public Dictionary<string, string[]> Errors { get; }

        /// <summary>
        /// Initializes a new instance with validation errors
        /// </summary>
        public ValidationException(Dictionary<string, string[]> errors)
            : base("Validation failed")
        {
            Errors = errors;
        }

        /// <summary>
        /// Initializes a new instance with a single error
        /// </summary>
        public ValidationException(string field, string error)
            : base("Validation failed")
        {
            Errors = new Dictionary<string, string[]>
            {
                { field, new[] { error } }
            };
        }
    }
}
