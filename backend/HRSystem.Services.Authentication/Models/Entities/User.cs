using System;

/// <summary>
/// User entity for database mapping
/// Package: com.hrsystem.backend.services.authentication.models.entities
/// Separation of Concerns: Domain model for user data
/// </summary>
namespace HRSystem.Services.Authentication.Models.Entities
{
    public class User
    {
        /// <summary>
        /// Unique identifier for the user
        /// </summary>
        public string Id { get; set; }

        /// <summary>
        /// User's first name
        /// </summary>
        public string FirstName { get; set; }

        /// <summary>
        /// User's last name
        /// </summary>
        public string LastName { get; set; }

        /// <summary>
        /// User's email address (unique)
        /// </summary>
        public string Email { get; set; }

        /// <summary>
        /// Hashed password
        /// </summary>
        public string PasswordHash { get; set; }

        /// <summary>
        /// User's role
        /// </summary>
        public string Role { get; set; } = "Employee";

        /// <summary>
        /// Indicates if the user's email is verified
        /// </summary>
        public bool IsEmailVerified { get; set; } = false;

        /// <summary>
        /// Indicates if the user account is active
        /// </summary>
        public bool IsActive { get; set; } = true;

        /// <summary>
        /// When the user account was created
        /// </summary>
        public DateTime CreatedAt { get; set; }

        /// <summary>
        /// When the user account was last updated
        /// </summary>
        public DateTime UpdatedAt { get; set; }

        /// <summary>
        /// Last login timestamp
        /// </summary>
        public DateTime? LastLoginAt { get; set; }
    }
}
