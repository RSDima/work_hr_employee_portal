using Xunit;
using HRSystem.Services.Authentication.Validators;
using HRSystem.Shared.DTOs;

/// <summary>
/// Unit tests for LoginValidator
/// Package: com.hrsystem.backend.services.authentication.tests
/// </summary>
namespace HRSystem.Services.Authentication.Tests
{
    public class LoginValidatorTests
    {
        private readonly LoginValidator _validator = new();

        [Fact]
        public void Validate_WithValidData_ReturnsSuccess()
        {
            // Arrange
            var request = new LoginRequestDto
            {
                Email = "john@example.com",
                Password = "ValidPassword123"
            };

            // Act
            var result = _validator.Validate(request);

            // Assert
            Assert.True(result.IsValid);
            Assert.Empty(result.Errors);
        }

        [Fact]
        public void Validate_WithMissingEmail_ReturnsFailed()
        {
            // Arrange
            var request = new LoginRequestDto
            {
                Email = "",
                Password = "ValidPassword123"
            };

            // Act
            var result = _validator.Validate(request);

            // Assert
            Assert.False(result.IsValid);
            Assert.Contains("Email", result.Errors.Keys);
        }

        [Fact]
        public void Validate_WithInvalidEmail_ReturnsFailed()
        {
            // Arrange
            var request = new LoginRequestDto
            {
                Email = "invalid-email",
                Password = "ValidPassword123"
            };

            // Act
            var result = _validator.Validate(request);

            // Assert
            Assert.False(result.IsValid);
            Assert.Contains("Email", result.Errors.Keys);
        }

        [Fact]
        public void Validate_WithMissingPassword_ReturnsFailed()
        {
            // Arrange
            var request = new LoginRequestDto
            {
                Email = "john@example.com",
                Password = ""
            };

            // Act
            var result = _validator.Validate(request);

            // Assert
            Assert.False(result.IsValid);
            Assert.Contains("Password", result.Errors.Keys);
        }

        [Fact]
        public void Validate_WithMultipleErrors_ReturnsFailed()
        {
            // Arrange
            var request = new LoginRequestDto
            {
                Email = "invalid",
                Password = ""
            };

            // Act
            var result = _validator.Validate(request);

            // Assert
            Assert.False(result.IsValid);
            Assert.True(result.Errors.Count >= 2);
        }
    }
}
