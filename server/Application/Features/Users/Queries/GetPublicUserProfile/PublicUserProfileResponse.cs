using System;

namespace Application.Features.Users.Queries.GetPublicUserProfile;

public sealed record PublicUserProfileResponse(
    string Nickname,
    DateOnly JoinedDate,
    string UserStatus,
    int Opinions,
    int Reactions,
    int Karma);