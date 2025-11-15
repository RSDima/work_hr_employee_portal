using HRSystem.Services.Authentication.Models.Entities;

/// <summary>
/// Repository interface for user data access
/// Package: com.hrsystem.backend.services.authentication.repositories
/// Separation of Concerns: Defines contract for user data operations
/// </summary>
namespace HRSystem.Services.Authentication.Repositories
{
    public interface IUserRepository
    {
        /// <summary>
        /// Creates a new user
        /// </summary>
        /// <param name="user">User entity to create</param>
        /// <returns>Created user</returns>
        Task<User> CreateAsync(User user);

        /// <summary>
        /// Gets a user by email
        /// </summary>
        /// <param name="email">User's email</param>
        /// <returns>User if found, null otherwise</returns>
        Task<User?> GetByEmailAsync(string email);

        /// <summary>
        /// Gets a user by ID
        /// </summary>
        /// <param name="userId">User ID</param>
        /// <returns>User if found, null otherwise</returns>
        Task<User?> GetByIdAsync(string userId);

        /// <summary>
        /// Updates user's last login timestamp
        /// </summary>
        /// <param name="userId">User ID</param>
        Task UpdateLastLoginAsync(string userId);

        /// <summary>
        /// Checks if email already exists
        /// </summary>
        /// <param name="email">Email to check</param>
        /// <returns>True if exists, false otherwise</returns>
        Task<bool> EmailExistsAsync(string email);
    }
}
