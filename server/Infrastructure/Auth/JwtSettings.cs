using System;
using System.ComponentModel.DataAnnotations;

namespace Infrastructure.Auth;

public class JwtSettings
{
    public const string SectionName = "Jwt";

    [Required(ErrorMessage = "Missing issuer name.")]
    public string Issuer { get; set; } = string.Empty;

    [Required(ErrorMessage = "Missing audience name.")]
    public string Audience { get; set; } = string.Empty;

    [Required(ErrorMessage = "Missing jwt signing key.")]
    [MinLength(32, ErrorMessage = "Jwt signing key should be at least 32 characters long.")]
    [RegularExpression("^[a-zA-Z0-9]+$", ErrorMessage = "Jwt signing key should contain only ASCII letters and digits.")]
    public string SecretKey { get; set; } = string.Empty;

    public TimeSpan AccessTokenLifetime { get; set; } = TimeSpan.FromMinutes(30);
    public TimeSpan RefreshTokenLifetime { get; set; } = TimeSpan.FromDays(7);
}