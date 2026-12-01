using System;
using System.Threading;
using System.Threading.Tasks;

using Application.Features.Users.Queries.GetPrivateUserProfile;
using Application.Features.Users.Queries.GetPublicUserProfile;

namespace Application.Features.Users.Queries;

public interface IUserQueryService
{
    Task<PublicUserProfileResponse?> GetPublicProfileByNicknameAsync(string nickname, CancellationToken ct = default);
    Task<PrivateUserProfileResponse?> GetPrivateProfileByIdAsync(Guid userId, CancellationToken ct = default);
}