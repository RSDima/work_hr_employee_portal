/// <summary>
/// Shared registration request DTO
/// Package: com.hrsystem.backend.shared.dtos
/// Separation of Concerns: Data transfer object for registration requests
/// </summary>
namespace HRSystem.Shared.DTOs
{
    public class RegisterRequestDto
    {
        /// <summary>
        /// User's first name
        /// </summary>
        public string FirstName { get; set; }

        /// <summary>
        /// User's last name
        /// </summary>
        public string LastName { get; set; }

        /// <summary>
        /// User's email address
        /// </summary>
        public string Email { get; set; }

        /// <summary>
        /// User's password (plain text, will be hashed)
        /// </summary>
        public string Password { get; set; }
    }
}
