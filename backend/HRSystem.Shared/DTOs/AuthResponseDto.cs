/// <summary>
/// Shared authentication response DTO
/// Package: com.hrsystem.backend.shared.dtos
/// Separation of Concerns: Data transfer object for authentication responses
/// </summary>
namespace HRSystem.Shared.DTOs
{
    public class AuthResponseDto
    {
        /// <summary>
        /// Whether the operation was successful
        /// </summary>
        public bool Success { get; set; }

        /// <summary>
        /// Response message
        /// </summary>
        public string Message { get; set; }

        /// <summary>
        /// User ID
        /// </summary>
        public string UserId { get; set; }

        /// <summary>
        /// User's email
        /// </summary>
        public string Email { get; set; }

        /// <summary>
        /// User's role
        /// </summary>
        public string Role { get; set; }

        /// <summary>
        /// JWT access token
        /// </summary>
        public string AccessToken { get; set; }

        /// <summary>
        /// JWT refresh token
        /// </summary>
        public string RefreshToken { get; set; }

        /// <summary>
        /// Token expiration time in seconds
        /// </summary>
        public int ExpiresIn { get; set; }
    }
}
