/// <summary>
/// Shared login request DTO
/// Package: com.hrsystem.backend.shared.dtos
/// Separation of Concerns: Data transfer object for login requests
/// </summary>
namespace HRSystem.Shared.DTOs
{
    public class LoginRequestDto
    {
        /// <summary>
        /// User's email address
        /// </summary>
        public string Email { get; set; }

        /// <summary>
        /// User's password (plain text)
        /// </summary>
        public string Password { get; set; }
    }
}
