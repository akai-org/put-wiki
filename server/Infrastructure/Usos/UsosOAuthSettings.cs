using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace Infrastructure.Usos;

public class UsosOAuthSettings : IValidatableObject
{
    public const string SectionName = "UsosOAuth";

    [Required(ErrorMessage = "Missing UsosOAuth consumer key.")]
    public string ConsumerKey { get; set; } = string.Empty;

    [Required(ErrorMessage = "Missing UsosOAuth consumer secret.")]
    public string ConsumerSecret { get; set; } = string.Empty;

    [Required(ErrorMessage = "Missing UsosOAuth base URL.")]
    public string BaseUrl { get; set; } = string.Empty;

    [Required(ErrorMessage = "Missing UsosOAuth callback URL.")]
    public string CallbackUrl { get; set; } = string.Empty;

    [Required(ErrorMessage = "Missing UsosOAuth scopes.")]
    public string Scopes { get; set; } = string.Empty;

    [Required(ErrorMessage = "Missing user's usos id hashing key.")]
    [Length(64, 64, ErrorMessage = "Hashing key should be exactly 64 characters long.")]
    [RegularExpression("^[a-zA-Z0-9]+$", ErrorMessage = "Hashing key should contain only ASCII letters and digits.")]
    public string HashingKey { get; set; } = string.Empty;

    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        var isAbsoluteHttpUrl = Uri.TryCreate(BaseUrl, UriKind.Absolute, out var uri)
                                && (uri.Scheme == Uri.UriSchemeHttp || uri.Scheme == Uri.UriSchemeHttps);

        if (!isAbsoluteHttpUrl)
        {
            yield return new ValidationResult(
                "UsosOAuth base URL must be an absolute http(s) URL.",
                [nameof(BaseUrl)]);
        }
    }
}