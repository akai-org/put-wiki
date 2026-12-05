using System;
using System.Threading;
using System.Threading.Tasks;

using Application.Features.Users.Queries.GetPrivateUserProfile;
using Application.Features.Users.Queries.GetPublicUserProfile;

using Domain.Users;

namespace Application.Features.Users.Queries;

public interface IUserQueryService
{
    Task<PublicUserProfileResponse?> GetPublicProfileBySlugAsync(ProfileSlug slug, CancellationToken ct = default);
    Task<PrivateUserProfileResponse?> GetPrivateProfileByIdAsync(Guid userId, CancellationToken ct = default);
}