using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Cryptography;
using System.Text;

namespace Infrastructure.Usos;

// OAuth 1.0a spec: https://oauth.net/core/1.0a/
public static class OAuth1Helper
{
    public const string SignatureMethod = "HMAC-SHA1";
    public const string Version = "1.0";

    public static Dictionary<string, string> BuildOAuthParameters(string consumerKey, string nonce, string timestamp, string? token)
    {
        var parameters = new Dictionary<string, string>
        {
            ["oauth_consumer_key"] = consumerKey,
            ["oauth_nonce"] = nonce,
            ["oauth_signature_method"] = SignatureMethod,
            ["oauth_timestamp"] = timestamp,
            ["oauth_version"] = Version,
        };

        if (!string.IsNullOrWhiteSpace(token))
        {
            parameters["oauth_token"] = token;
        }

        return parameters;
    }

    public static string CreateSignatureBaseString(string httpMethod, string url, IReadOnlyDictionary<string, string> parameters)
    {
        var sorted = parameters.OrderBy(p => p.Key, StringComparer.Ordinal).ThenBy(p => p.Value, StringComparer.Ordinal);
        var parameterString = string.Join("&", sorted.Select(p => $"{UrlEncode(p.Key)}={UrlEncode(p.Value)}"));
        return $"{httpMethod.ToUpperInvariant()}&{UrlEncode(url)}&{UrlEncode(parameterString)}";
    }

    public static string ComputeHmacSha1Signature(string signatureBaseString, string consumerSecret, string? tokenSecret)
    {
        var signingKey = $"{UrlEncode(consumerSecret)}&{UrlEncode(tokenSecret ?? string.Empty)}";

#pragma warning disable CA5350 // HMAC-SHA1 is required by OAuth 1.0a used by USOS API
#pragma warning disable S4790
        using var hmac = new HMACSHA1(Encoding.ASCII.GetBytes(signingKey));
#pragma warning restore S4790
#pragma warning restore CA5350 // Do Not Use Weak Cryptographic Algorithms

        var signatureBytes = hmac.ComputeHash(Encoding.ASCII.GetBytes(signatureBaseString));
        return Convert.ToBase64String(signatureBytes);
    }

    public static string BuildAuthorizationHeader(IReadOnlyDictionary<string, string> parameters)
    {
        var headerParams = parameters
            .Where(p => p.Key.StartsWith("oauth_", StringComparison.Ordinal))
            .OrderBy(p => p.Key, StringComparer.Ordinal)
            .Select(p => $"{UrlEncode(p.Key)}=\"{UrlEncode(p.Value)}\"");

        return $"OAuth {string.Join(", ", headerParams)}";
    }

    public static string UrlEncode(string value)
    {
        const string unreservedChars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_.~";
        var result = new StringBuilder();

        var bytes = Encoding.UTF8.GetBytes(value);
        foreach (byte b in bytes)
        {
            char symbol = (char)b;
            if (unreservedChars.Contains(symbol, StringComparison.Ordinal))
            {
                result.Append(symbol);
            }
            else
            {
                result.Append('%' + string.Format(System.Globalization.CultureInfo.InvariantCulture, "{0:X2}", (int)b));
            }
        }

        return result.ToString();
    }
}