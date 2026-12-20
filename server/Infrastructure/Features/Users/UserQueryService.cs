using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

using Application.Features.Users.Queries;
using Application.Features.Users.Queries.GetPrivateUserProfile;
using Application.Features.Users.Queries.GetPublicUserProfile;

using Domain.Users;

using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Features.Users;

public class UserQueryService(AppDbContext context) : IUserQueryService
{
    // TODO: Replace temporary hardcoded values once AccountStatus (#179), opinions, reactions, and karma are implemented.
    private const string DefaultUserStatus = "Aktywny";
    private const int DefaultOpinionsCount = 0;
    private const int DefaultReactionsCount = 0;
    private const int DefaultKarma = 0;

    public async Task<PublicUserProfileResponse?> GetPublicProfileBySlugAsync(
        ProfileSlug slug,
        CancellationToken ct = default)
    {
        return await context.Users
            .AsNoTracking()
            .Where(u => u.ProfileSlug == slug)
            .Select(u => new PublicUserProfileResponse(
                u.Nickname!.Value,
                u.JoinedAt,
                DefaultUserStatus,
                DefaultOpinionsCount,
                DefaultReactionsCount,
                DefaultKarma))
            .FirstOrDefaultAsync(ct);
    }

    public async Task<PrivateUserProfileResponse?> GetPrivateProfileByIdAsync(
        Guid userId,
        CancellationToken ct = default)
    {
        return await context.Users
            .AsNoTracking()
            .Where(u => u.Id == userId)
            .Select(u => new PrivateUserProfileResponse(
                u.Nickname != null ? u.Nickname.Value : null,
                u.JoinedAt,
                u.ProfileSlug != null ? u.ProfileSlug.Value : null,
                DefaultUserStatus))
            .FirstOrDefaultAsync(ct);
    }
}