using Xunit;
using HRSystem.Services.Authentication.Services;
using HRSystem.Services.Authentication.Repositories;
using HRSystem.Shared.DTOs;
using HRSystem.Shared.Exceptions;

/// <summary>
/// Unit tests for AuthenticationService
/// Package: com.hrsystem.backend.services.authentication.tests
/// </summary>
namespace HRSystem.Services.Authentication.Tests
{
    public class AuthenticationServiceTests
    {
        private readonly IUserRepository _userRepository;
        private readonly IAuthenticationService _authService;

        public AuthenticationServiceTests()
        {
            _userRepository = new UserRepository();
            _authService = new AuthenticationService(_userRepository);
        }

        #region Registration Tests

        [Fact]
        public async Task RegisterAsync_WithValidData_ReturnsSuccessResponse()
        {
            // Arrange
            var request = new RegisterRequestDto
            {
                FirstName = "John",
                LastName = "Doe",
                Email = $"john-{Guid.NewGuid()}@example.com",
                Password = "ValidPassword123"
            };

            // Act
            var response = await _authService.RegisterAsync(request);

            // Assert
            Assert.NotNull(response);
            Assert.True(response.Success);
            Assert.NotNull(response.UserId);
            Assert.NotNull(response.AccessToken);
            Assert.NotNull(response.RefreshToken);
            Assert.Equal("Employee", response.Role);
        }

        [Fact]
        public async Task RegisterAsync_WithDuplicateEmail_ThrowsException()
        {
            // Arrange
            var email = $"john-{Guid.NewGuid()}@example.com";
            var request = new RegisterRequestDto
            {
                FirstName = "John",
                LastName = "Doe",
                Email = email,
                Password = "ValidPassword123"
            };

            // First registration
            await _authService.RegisterAsync(request);

            // Act & Assert - Second registration with same email should fail
            await Assert.ThrowsAsync<EmailAlreadyExistsException>(
                () => _authService.RegisterAsync(request));
        }

        [Fact]
        public async Task RegisterAsync_WithInvalidEmail_ThrowsValidationException()
        {
            // Arrange
            var request = new RegisterRequestDto
            {
                FirstName = "John",
                LastName = "Doe",
                Email = "invalid-email",
                Password = "ValidPassword123"
            };

            // Act & Assert
            await Assert.ThrowsAsync<ValidationException>(
                () => _authService.RegisterAsync(request));
        }

        [Fact]
        public async Task RegisterAsync_WithShortPassword_ThrowsValidationException()
        {
            // Arrange
            var request = new RegisterRequestDto
            {
                FirstName = "John",
                LastName = "Doe",
                Email = "john@example.com",
                Password = "Short"
            };

            // Act & Assert
            await Assert.ThrowsAsync<ValidationException>(
                () => _authService.RegisterAsync(request));
        }

        #endregion

        #region Login Tests

        [Fact]
        public async Task LoginAsync_WithValidCredentials_ReturnsSuccessResponse()
        {
            // Arrange
            var email = $"john-{Guid.NewGuid()}@example.com";
            var password = "ValidPassword123";
            
            var registerRequest = new RegisterRequestDto
            {
                FirstName = "John",
                LastName = "Doe",
                Email = email,
                Password = password
            };

            await _authService.RegisterAsync(registerRequest);

            var loginRequest = new LoginRequestDto
            {
                Email = email,
                Password = password
            };

            // Act
            var response = await _authService.LoginAsync(loginRequest);

            // Assert
            Assert.NotNull(response);
            Assert.True(response.Success);
            Assert.NotNull(response.AccessToken);
            Assert.NotNull(response.RefreshToken);
        }

        [Fact]
        public async Task LoginAsync_WithInvalidPassword_ThrowsException()
        {
            // Arrange
            var email = $"john-{Guid.NewGuid()}@example.com";
            
            var registerRequest = new RegisterRequestDto
            {
                FirstName = "John",
                LastName = "Doe",
                Email = email,
                Password = "ValidPassword123"
            };

            await _authService.RegisterAsync(registerRequest);

            var loginRequest = new LoginRequestDto
            {
                Email = email,
                Password = "WrongPassword"
            };

            // Act & Assert
            await Assert.ThrowsAsync<InvalidCredentialsException>(
                () => _authService.LoginAsync(loginRequest));
        }

        [Fact]
        public async Task LoginAsync_WithNonExistentEmail_ThrowsException()
        {
            // Arrange
            var loginRequest = new LoginRequestDto
            {
                Email = "nonexistent@example.com",
                Password = "ValidPassword123"
            };

            // Act & Assert
            await Assert.ThrowsAsync<InvalidCredentialsException>(
                () => _authService.LoginAsync(loginRequest));
        }

        [Fact]
        public async Task LoginAsync_WithInvalidEmail_ThrowsValidationException()
        {
            // Arrange
            var loginRequest = new LoginRequestDto
            {
                Email = "invalid-email",
                Password = "ValidPassword123"
            };

            // Act & Assert
            await Assert.ThrowsAsync<ValidationException>(
                () => _authService.LoginAsync(loginRequest));
        }

        #endregion

        #region Token Tests

        [Fact]
        public async Task GenerateToken_ReturnsNonEmptyToken()
        {
            // Arrange
            var registerRequest = new RegisterRequestDto
            {
                FirstName = "John",
                LastName = "Doe",
                Email = "john@example.com",
                Password = "ValidPassword123"
            };

            var response = await _authService.RegisterAsync(registerRequest);

            // Assert
            Assert.NotNull(response.AccessToken);
            Assert.NotEmpty(response.AccessToken);
            Assert.Contains(".", response.AccessToken); // JWT should have dots
        }

        [Fact]
        public async Task GenerateRefreshToken_ReturnsNonEmptyToken()
        {
            // Arrange
            var email = $"john-{Guid.NewGuid()}@example.com";
            
            var registerRequest = new RegisterRequestDto
            {
                FirstName = "John",
                LastName = "Doe",
                Email = email,
                Password = "ValidPassword123"
            };

            var response = await _authService.RegisterAsync(registerRequest);

            // Assert
            Assert.NotNull(response.RefreshToken);
            Assert.NotEmpty(response.RefreshToken);
        }

        #endregion
    }
}
