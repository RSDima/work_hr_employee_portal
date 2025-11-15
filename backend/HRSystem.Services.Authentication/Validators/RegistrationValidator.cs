using HRSystem.Shared.DTOs;
using HRSystem.Shared.Exceptions;
using System.Text.RegularExpressions;

/// <summary>
/// Validator for registration requests
/// Package: com.hrsystem.backend.services.authentication.validators
/// Separation of Concerns: Validates business rules for registration
/// </summary>
namespace HRSystem.Services.Authentication.Validators
{
    public class RegistrationValidator
    {
        private const int MinPasswordLength = 8;
        private const int MaxNameLength = 50;
        private const int MinNameLength = 2;
        private static readonly Regex EmailRegex = new Regex(
            @"^[^\s@]+@[^\s@]+\.[^\s@]+$",
            RegexOptions.Compiled | RegexOptions.IgnoreCase);

        /// <summary>
        /// Validates registration request data
        /// </summary>
        /// <param name="request">Registration request</param>
        /// <returns>Validation result with errors if any</returns>
        public ValidationResult Validate(RegisterRequestDto request)
        {
            var errors = new Dictionary<string, List<string>>();

            // Validate FirstName
            if (string.IsNullOrWhiteSpace(request.FirstName))
            {
                AddError(errors, nameof(request.FirstName), "First name is required.");
            }
            else if (request.FirstName.Length < MinNameLength)
            {
                AddError(errors, nameof(request.FirstName), 
                    $"First name must be at least {MinNameLength} characters.");
            }
            else if (request.FirstName.Length > MaxNameLength)
            {
                AddError(errors, nameof(request.FirstName), 
                    $"First name cannot exceed {MaxNameLength} characters.");
            }

            // Validate LastName
            if (string.IsNullOrWhiteSpace(request.LastName))
            {
                AddError(errors, nameof(request.LastName), "Last name is required.");
            }
            else if (request.LastName.Length < MinNameLength)
            {
                AddError(errors, nameof(request.LastName), 
                    $"Last name must be at least {MinNameLength} characters.");
            }
            else if (request.LastName.Length > MaxNameLength)
            {
                AddError(errors, nameof(request.LastName), 
                    $"Last name cannot exceed {MaxNameLength} characters.");
            }

            // Validate Email
            if (string.IsNullOrWhiteSpace(request.Email))
            {
                AddError(errors, nameof(request.Email), "Email is required.");
            }
            else if (!EmailRegex.IsMatch(request.Email))
            {
                AddError(errors, nameof(request.Email), "Invalid email format.");
            }

            // Validate Password
            if (string.IsNullOrWhiteSpace(request.Password))
            {
                AddError(errors, nameof(request.Password), "Password is required.");
            }
            else if (request.Password.Length < MinPasswordLength)
            {
                AddError(errors, nameof(request.Password), 
                    $"Password must be at least {MinPasswordLength} characters.");
            }

            return new ValidationResult(errors.Count == 0, errors);
        }

        /// <summary>
        /// Helper method to add error to errors dictionary
        /// </summary>
        private static void AddError(Dictionary<string, List<string>> errors, 
            string field, string message)
        {
            if (!errors.ContainsKey(field))
            {
                errors[field] = new List<string>();
            }
            errors[field].Add(message);
        }
    }

    /// <summary>
    /// Validation result containing status and errors
    /// </summary>
    public class ValidationResult
    {
        public bool IsValid { get; }
        public Dictionary<string, List<string>> Errors { get; }

        public ValidationResult(bool isValid, Dictionary<string, List<string>>? errors = null)
        {
            IsValid = isValid;
            Errors = errors ?? new Dictionary<string, List<string>>();
        }
    }
}
