using System;

namespace Application.Features.Users.Queries.GetPrivateUserProfile;

public sealed record PrivateUserProfileResponse(
    string? Nickname,
    DateTimeOffset JoinedAt,
    string? ProfileSlug,
    string UserStatus);