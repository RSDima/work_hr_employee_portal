using HRSystem.Services.Authentication.Models.Entities;

/// <summary>
/// In-memory implementation of user repository for demo purposes
/// Package: com.hrsystem.backend.services.authentication.repositories
/// Separation of Concerns: Implements user data access
/// Note: In production, this would use Entity Framework Core with SQL Server
/// </summary>
namespace HRSystem.Services.Authentication.Repositories
{
    public class UserRepository : IUserRepository
    {
        // In-memory storage for demo purposes
        private readonly List<User> _users = new();

        /// <summary>
        /// Creates a new user
        /// </summary>
        public async Task<User> CreateAsync(User user)
        {
            user.Id = Guid.NewGuid().ToString();
            user.CreatedAt = DateTime.UtcNow;
            user.UpdatedAt = DateTime.UtcNow;
            _users.Add(user);
            return await Task.FromResult(user);
        }

        /// <summary>
        /// Gets a user by email
        /// </summary>
        public async Task<User?> GetByEmailAsync(string email)
        {
            var user = _users.FirstOrDefault(u => u.Email == email.ToLower());
            return await Task.FromResult(user);
        }

        /// <summary>
        /// Gets a user by ID
        /// </summary>
        public async Task<User?> GetByIdAsync(string userId)
        {
            var user = _users.FirstOrDefault(u => u.Id == userId);
            return await Task.FromResult(user);
        }

        /// <summary>
        /// Updates user's last login timestamp
        /// </summary>
        public async Task UpdateLastLoginAsync(string userId)
        {
            var user = _users.FirstOrDefault(u => u.Id == userId);
            if (user != null)
            {
                user.LastLoginAt = DateTime.UtcNow;
                user.UpdatedAt = DateTime.UtcNow;
            }
            await Task.CompletedTask;
        }

        /// <summary>
        /// Checks if email already exists
        /// </summary>
        public async Task<bool> EmailExistsAsync(string email)
        {
            var exists = _users.Any(u => u.Email == email.ToLower());
            return await Task.FromResult(exists);
        }

        /// <summary>
        /// Clears all users (for testing purposes)
        /// </summary>
        public void Clear()
        {
            _users.Clear();
        }
    }
}
