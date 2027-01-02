using System;

namespace Application.Features.Users.Queries.GetPublicUserProfile;

public sealed record PublicUserProfileResponse(
    string Nickname,
    DateTimeOffset JoinedAt,
    string UserStatus,
    int Opinions,
    int Reactions,
    int Karma);