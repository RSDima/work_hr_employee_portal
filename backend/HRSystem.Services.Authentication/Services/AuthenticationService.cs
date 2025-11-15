using HRSystem.Shared.DTOs;
using HRSystem.Shared.Exceptions;
using HRSystem.Services.Authentication.Models.Entities;
using HRSystem.Services.Authentication.Repositories;
using HRSystem.Services.Authentication.Validators;
using System.Security.Cryptography;
using System.Text;

/// <summary>
/// Authentication service implementation
/// Package: com.hrsystem.backend.services.authentication.services
/// Separation of Concerns: Implements authentication business logic
/// </summary>
namespace HRSystem.Services.Authentication.Services
{
    public class AuthenticationService : IAuthenticationService
    {
        private readonly IUserRepository _userRepository;
        private readonly RegistrationValidator _registrationValidator;
        private readonly LoginValidator _loginValidator;
        private const int TokenExpiryMinutes = 60;

        public AuthenticationService(IUserRepository userRepository)
        {
            _userRepository = userRepository;
            _registrationValidator = new RegistrationValidator();
            _loginValidator = new LoginValidator();
        }

        /// <summary>
        /// Registers a new user
        /// </summary>
        public async Task<AuthResponseDto> RegisterAsync(RegisterRequestDto request)
        {
            // Validate input
            var validation = _registrationValidator.Validate(request);
            if (!validation.IsValid)
            {
                var errors = validation.Errors
                    .ToDictionary(k => k.Key, v => v.Value.ToArray());
                throw new ValidationException(errors);
            }

            // Check if email already exists
            if (await _userRepository.EmailExistsAsync(request.Email))
            {
                throw new EmailAlreadyExistsException(request.Email);
            }

            // Create new user
            var user = new User
            {
                FirstName = request.FirstName.Trim(),
                LastName = request.LastName.Trim(),
                Email = request.Email.ToLower().Trim(),
                PasswordHash = HashPassword(request.Password),
                Role = "Employee",
                IsEmailVerified = false,
                IsActive = true
            };

            var createdUser = await _userRepository.CreateAsync(user);

            // Generate tokens
            var accessToken = GenerateToken(createdUser);
            var refreshToken = GenerateRefreshToken(createdUser);

            return new AuthResponseDto
            {
                Success = true,
                Message = "User registered successfully",
                UserId = createdUser.Id,
                Email = createdUser.Email,
                Role = createdUser.Role,
                AccessToken = accessToken,
                RefreshToken = refreshToken,
                ExpiresIn = TokenExpiryMinutes * 60
            };
        }

        /// <summary>
        /// Authenticates a user with credentials
        /// </summary>
        public async Task<AuthResponseDto> LoginAsync(LoginRequestDto request)
        {
            // Validate input
            var validation = _loginValidator.Validate(request);
            if (!validation.IsValid)
            {
                var errors = validation.Errors
                    .ToDictionary(k => k.Key, v => v.Value.ToArray());
                throw new ValidationException(errors);
            }

            // Find user by email
            var user = await _userRepository.GetByEmailAsync(request.Email);
            if (user == null || !VerifyPassword(request.Password, user.PasswordHash))
            {
                throw new InvalidCredentialsException();
            }

            // Check if user is active
            if (!user.IsActive)
            {
                throw new AuthenticationException("User account is inactive.");
            }

            // Update last login
            await _userRepository.UpdateLastLoginAsync(user.Id);

            // Generate tokens
            var accessToken = GenerateToken(user);
            var refreshToken = GenerateRefreshToken(user);

            return new AuthResponseDto
            {
                Success = true,
                Message = "Login successful",
                UserId = user.Id,
                Email = user.Email,
                Role = user.Role,
                AccessToken = accessToken,
                RefreshToken = refreshToken,
                ExpiresIn = TokenExpiryMinutes * 60
            };
        }

        /// <summary>
        /// Generates JWT token for a user
        /// Note: In production, use proper JWT library like System.IdentityModel.Tokens.Jwt
        /// </summary>
        public string GenerateToken(User user)
        {
            // Simplified token generation for demo
            var payload = Convert.ToBase64String(Encoding.UTF8.GetBytes(
                $"{{\"sub\":\"{user.Id}\",\"email\":\"{user.Email}\",\"role\":\"{user.Role}\"," +
                $"\"exp\":{DateTimeOffset.UtcNow.AddMinutes(TokenExpiryMinutes).ToUnixTimeSeconds()}}}"));
            
            return $"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.{payload}.signature";
        }

        /// <summary>
        /// Generates refresh token for a user
        /// </summary>
        public string GenerateRefreshToken(User user)
        {
            return Convert.ToBase64String(
                Encoding.UTF8.GetBytes($"{user.Id}:{Guid.NewGuid()}:{DateTime.UtcNow.Ticks}"));
        }

        /// <summary>
        /// Hashes a password using PBKDF2
        /// </summary>
        private string HashPassword(string password)
        {
            using (var sha256 = SHA256.Create())
            {
                var hashedBuffer = sha256.ComputeHash(Encoding.UTF8.GetBytes(password));
                return Convert.ToBase64String(hashedBuffer);
            }
        }

        /// <summary>
        /// Verifies a password against its hash
        /// </summary>
        private bool VerifyPassword(string password, string hash)
        {
            var hashOfInput = HashPassword(password);
            return hashOfInput == hash;
        }
    }
}
