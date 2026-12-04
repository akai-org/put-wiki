using System;
using System.Text.RegularExpressions;

using FluentResults;

namespace Domain.Users;

public sealed partial record ProfileSlug
{
    public const int SuffixLength = 8;
    public const int MaxLength = Nickname.MaxLength + 1 + SuffixLength;

    private const string FallbackPrefix = "user";

    public string Value { get; }

    private ProfileSlug(string value)
    {
        Value = value;
    }

    public static ProfileSlug Create(Nickname nickname, Guid userId)
    {
        ArgumentNullException.ThrowIfNull(nickname);

        if (userId == Guid.Empty)
            throw new ArgumentException("User ID cannot be empty.", nameof(userId));

        var prefix = Slugify(nickname.Value);
        if (string.IsNullOrEmpty(prefix))
            prefix = FallbackPrefix;

        var suffix = userId.ToString("N")[^SuffixLength..];

        return new ProfileSlug($"{prefix}-{suffix}");
    }

    public static Result<ProfileSlug> Parse(string? slug)
    {
        if (string.IsNullOrWhiteSpace(slug))
            return Result.Fail(new ProfileSlugInvalidFormatError());

        if (slug.Length > MaxLength)
            return Result.Fail(new ProfileSlugTooLongError(MaxLength));

        if (!SlugRegex().IsMatch(slug))
            return Result.Fail(new ProfileSlugInvalidFormatError());

        return Result.Ok(new ProfileSlug(slug));
    }

    public override string ToString() => Value;

    private static string Slugify(string text)
    {
        var str = text.ToLowerInvariant();

        str = str.Replace("ą", "a").Replace("ć", "c").Replace("ę", "e")
            .Replace("ł", "l").Replace("ń", "n").Replace("ó", "o")
            .Replace("ś", "s").Replace("ź", "z").Replace("ż", "z");

        str = InvalidCharsRegex().Replace(str, "");
        str = SeparatorRegex().Replace(str.Trim(), "-").Trim('-');

        return str;
    }

    [GeneratedRegex(@"[^a-z0-9\s_-]")]
    private static partial Regex InvalidCharsRegex();

    [GeneratedRegex(@"[\s_-]+")]
    private static partial Regex SeparatorRegex();

    [GeneratedRegex("^[a-z0-9]+(?:-[a-z0-9]+)*-[a-f0-9]{8}$")]
    private static partial Regex SlugRegex();
}