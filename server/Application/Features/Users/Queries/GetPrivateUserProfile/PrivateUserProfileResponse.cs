using System;

namespace Application.Features.Users.Queries.GetPrivateUserProfile;

public sealed record PrivateUserProfileResponse(
    string? Nickname,
    DateOnly JoinedDate,
    bool IsUsosVerified,
    string? ProfileSlug,
    string UserStatus);