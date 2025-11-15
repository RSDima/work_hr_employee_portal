using HRSystem.Shared.DTOs;
using HRSystem.Shared.Exceptions;
using HRSystem.Services.Authentication.Models.Entities;
using HRSystem.Services.Authentication.Repositories;
using System.Security.Cryptography;
using System.Text;

/// <summary>
/// Authentication service interface
/// Package: com.hrsystem.backend.services.authentication.services
/// Separation of Concerns: Defines contract for authentication operations
/// </summary>
namespace HRSystem.Services.Authentication.Services
{
    public interface IAuthenticationService
    {
        /// <summary>
        /// Registers a new user
        /// </summary>
        /// <param name="request">Registration request</param>
        /// <returns>Authentication response with tokens</returns>
        Task<AuthResponseDto> RegisterAsync(RegisterRequestDto request);

        /// <summary>
        /// Authenticates a user with credentials
        /// </summary>
        /// <param name="request">Login request</param>
        /// <returns>Authentication response with tokens</returns>
        Task<AuthResponseDto> LoginAsync(LoginRequestDto request);

        /// <summary>
        /// Generates JWT token for a user
        /// </summary>
        /// <param name="user">User entity</param>
        /// <returns>JWT token string</returns>
        string GenerateToken(User user);

        /// <summary>
        /// Generates refresh token for a user
        /// </summary>
        /// <param name="user">User entity</param>
        /// <returns>Refresh token string</returns>
        string GenerateRefreshToken(User user);
    }
}
