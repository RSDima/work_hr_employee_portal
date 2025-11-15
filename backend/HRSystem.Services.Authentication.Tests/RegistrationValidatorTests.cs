using Xunit;
using HRSystem.Services.Authentication.Validators;
using HRSystem.Shared.DTOs;

/// <summary>
/// Unit tests for RegistrationValidator
/// Package: com.hrsystem.backend.services.authentication.tests
/// </summary>
namespace HRSystem.Services.Authentication.Tests
{
    public class RegistrationValidatorTests
    {
        private readonly RegistrationValidator _validator = new();

        [Fact]
        public void Validate_WithValidData_ReturnsSuccess()
        {
            // Arrange
            var request = new RegisterRequestDto
            {
                FirstName = "John",
                LastName = "Doe",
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
        public void Validate_WithMissingFirstName_ReturnsFailed()
        {
            // Arrange
            var request = new RegisterRequestDto
            {
                FirstName = "",
                LastName = "Doe",
                Email = "john@example.com",
                Password = "ValidPassword123"
            };

            // Act
            var result = _validator.Validate(request);

            // Assert
            Assert.False(result.IsValid);
            Assert.Contains("FirstName", result.Errors.Keys);
        }

        [Fact]
        public void Validate_WithShortFirstName_ReturnsFailed()
        {
            // Arrange
            var request = new RegisterRequestDto
            {
                FirstName = "J",
                LastName = "Doe",
                Email = "john@example.com",
                Password = "ValidPassword123"
            };

            // Act
            var result = _validator.Validate(request);

            // Assert
            Assert.False(result.IsValid);
            Assert.Contains("FirstName", result.Errors.Keys);
        }

        [Fact]
        public void Validate_WithTooLongFirstName_ReturnsFailed()
        {
            // Arrange
            var request = new RegisterRequestDto
            {
                FirstName = new string('A', 51),
                LastName = "Doe",
                Email = "john@example.com",
                Password = "ValidPassword123"
            };

            // Act
            var result = _validator.Validate(request);

            // Assert
            Assert.False(result.IsValid);
            Assert.Contains("FirstName", result.Errors.Keys);
        }

        [Fact]
        public void Validate_WithInvalidEmail_ReturnsFailed()
        {
            // Arrange
            var request = new RegisterRequestDto
            {
                FirstName = "John",
                LastName = "Doe",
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
        public void Validate_WithShortPassword_ReturnsFailed()
        {
            // Arrange
            var request = new RegisterRequestDto
            {
                FirstName = "John",
                LastName = "Doe",
                Email = "john@example.com",
                Password = "Short1"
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
            var request = new RegisterRequestDto
            {
                FirstName = "",
                LastName = "",
                Email = "invalid-email",
                Password = "Short"
            };

            // Act
            var result = _validator.Validate(request);

            // Assert
            Assert.False(result.IsValid);
            Assert.True(result.Errors.Count >= 3);
        }

        [Fact]
        public void Validate_WithValidMinimumLengthFirstName_ReturnsSuccess()
        {
            // Arrange
            var request = new RegisterRequestDto
            {
                FirstName = "Jo",
                LastName = "Do",
                Email = "john@example.com",
                Password = "ValidPassword123"
            };

            // Act
            var result = _validator.Validate(request);

            // Assert
            Assert.True(result.IsValid);
        }

        [Fact]
        public void Validate_WithValidMaximumLengthFirstName_ReturnsSuccess()
        {
            // Arrange
            var request = new RegisterRequestDto
            {
                FirstName = new string('A', 50),
                LastName = "Doe",
                Email = "john@example.com",
                Password = "ValidPassword123"
            };

            // Act
            var result = _validator.Validate(request);

            // Assert
            Assert.True(result.IsValid);
        }
    }
}
