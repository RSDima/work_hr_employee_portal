using HRSystem.Shared.DTOs;
using System.Text.RegularExpressions;

/// <summary>
/// Validator for login requests
/// Package: com.hrsystem.backend.services.authentication.validators
/// Separation of Concerns: Validates business rules for login
/// </summary>
namespace HRSystem.Services.Authentication.Validators
{
    public class LoginValidator
    {
        private static readonly Regex EmailRegex = new Regex(
            @"^[^\s@]+@[^\s@]+\.[^\s@]+$",
            RegexOptions.Compiled | RegexOptions.IgnoreCase);

        /// <summary>
        /// Validates login request data
        /// </summary>
        /// <param name="request">Login request</param>
        /// <returns>Validation result with errors if any</returns>
        public ValidationResult Validate(LoginRequestDto request)
        {
            var errors = new Dictionary<string, List<string>>();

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
}
