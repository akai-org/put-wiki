using FluentResults;

namespace Domain.Users;

public class ProfileSlugTooLongError(int maxLength)
    : Error($"Profile slug must be at most {maxLength} characters long.");

public class ProfileSlugInvalidFormatError()
    : Error("Profile slug must consist of lowercase ASCII letters, digits, and single hyphens, ending with an 8-character lowercase hexadecimal suffix.");