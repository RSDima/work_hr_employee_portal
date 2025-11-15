using Microsoft.AspNetCore.Mvc;
using HRSystem.Shared.DTOs;
using HRSystem.Shared.Exceptions;
using HRSystem.Services.Authentication.Services;

/// <summary>
/// Authentication API controller
/// Package: com.hrsystem.backend.services.authentication.controllers
/// Separation of Concerns: Handles HTTP requests and responses
/// </summary>
namespace HRSystem.Services.Authentication.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthenticationService _authService;
        private readonly ILogger<AuthController> _logger;

        public AuthController(IAuthenticationService authService, ILogger<AuthController> logger)
        {
            _authService = authService;
            _logger = logger;
        }

        /// <summary>
        /// Register a new user
        /// POST /api/auth/register
        /// </summary>
        /// <param name="request">Registration request with user details</param>
        /// <returns>Authentication response with JWT tokens</returns>
        [HttpPost("register")]
        [ProducesResponseType(typeof(AuthResponseDto), StatusCodes.Status201Created)]
        [ProducesResponseType(typeof(ErrorResponse), StatusCodes.Status400BadRequest)]
        [ProducesResponseType(typeof(ErrorResponse), StatusCodes.Status409Conflict)]
        public async Task<IActionResult> Register([FromBody] RegisterRequestDto request)
        {
            try
            {
                _logger.LogInformation($"Registration attempt for email: {request.Email}");

                if (!ModelState.IsValid)
                {
                    return BadRequest(new ErrorResponse 
                    { 
                        Message = "Invalid request",
                        Errors = ModelState.Values
                            .SelectMany(v => v.Errors)
                            .Select(e => e.ErrorMessage)
                            .ToList()
                    });
                }

                var response = await _authService.RegisterAsync(request);
                return CreatedAtAction(nameof(Register), response);
            }
            catch (EmailAlreadyExistsException ex)
            {
                _logger.LogWarning($"Registration failed: {ex.Message}");
                return Conflict(new ErrorResponse { Message = ex.Message });
            }
            catch (ValidationException ex)
            {
                _logger.LogWarning($"Registration validation failed: {string.Join(", ", ex.Errors.Values.SelectMany(v => v))}");
                return BadRequest(new ErrorResponse
                {
                    Message = "Validation failed",
                    Errors = ex.Errors.Values.SelectMany(v => v).ToList()
                });
            }
            catch (Exception ex)
            {
                _logger.LogError($"Registration error: {ex.Message}");
                return StatusCode(StatusCodes.Status500InternalServerError,
                    new ErrorResponse { Message = "An error occurred during registration" });
            }
        }

        /// <summary>
        /// Login user with credentials
        /// POST /api/auth/login
        /// </summary>
        /// <param name="request">Login request with email and password</param>
        /// <returns>Authentication response with JWT tokens</returns>
        [HttpPost("login")]
        [ProducesResponseType(typeof(AuthResponseDto), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ErrorResponse), StatusCodes.Status400BadRequest)]
        [ProducesResponseType(typeof(ErrorResponse), StatusCodes.Status401Unauthorized)]
        public async Task<IActionResult> Login([FromBody] LoginRequestDto request)
        {
            try
            {
                _logger.LogInformation($"Login attempt for email: {request.Email}");

                if (!ModelState.IsValid)
                {
                    return BadRequest(new ErrorResponse
                    {
                        Message = "Invalid request",
                        Errors = ModelState.Values
                            .SelectMany(v => v.Errors)
                            .Select(e => e.ErrorMessage)
                            .ToList()
                    });
                }

                var response = await _authService.LoginAsync(request);
                return Ok(response);
            }
            catch (ValidationException ex)
            {
                _logger.LogWarning($"Login validation failed");
                return BadRequest(new ErrorResponse
                {
                    Message = "Validation failed",
                    Errors = ex.Errors.Values.SelectMany(v => v).ToList()
                });
            }
            catch (InvalidCredentialsException ex)
            {
                _logger.LogWarning($"Login failed: {ex.Message}");
                return Unauthorized(new ErrorResponse { Message = ex.Message });
            }
            catch (AuthenticationException ex)
            {
                _logger.LogWarning($"Authentication error: {ex.Message}");
                return StatusCode(StatusCodes.Status403Forbidden,
                    new ErrorResponse { Message = ex.Message });
            }
            catch (Exception ex)
            {
                _logger.LogError($"Login error: {ex.Message}");
                return StatusCode(StatusCodes.Status500InternalServerError,
                    new ErrorResponse { Message = "An error occurred during login" });
            }
        }

        /// <summary>
        /// Health check endpoint
        /// GET /api/auth/health
        /// </summary>
        [HttpGet("health")]
        public IActionResult Health()
        {
            return Ok(new { status = "ok", timestamp = DateTime.UtcNow });
        }
    }

    /// <summary>
    /// Standard error response DTO
    /// </summary>
    public class ErrorResponse
    {
        public string? Message { get; set; }
        public List<string> Errors { get; set; } = new();
    }
}
