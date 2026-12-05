using System;

namespace Application.Features.Users.Queries.GetPrivateUserProfile;

public sealed record PrivateUserProfileResponse(
    string? Nickname,
    DateOnly JoinedDate,
    string? ProfileSlug,
    string UserStatus);