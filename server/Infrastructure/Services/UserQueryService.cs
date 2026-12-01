using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

using Application.Features.Users.Queries;
using Application.Features.Users.Queries.GetPrivateUserProfile;
using Application.Features.Users.Queries.GetPublicUserProfile;

using Domain.Users;

using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Services;

public class UserQueryService(AppDbContext context) : IUserQueryService
{
    // TODO: Replace temporary hardcoded values once AccountStatus (#179), opinions, reactions, and karma are implemented.
    private const string DefaultUserStatus = "Aktywny";
    private const int DefaultOpinionsCount = 0;
    private const int DefaultReactionsCount = 0;
    private const int DefaultKarma = 0;
    private const bool DefaultIsUsosVerified = true;

    public async Task<PublicUserProfileResponse?> GetPublicProfileByNicknameAsync(
        string nickname,
        CancellationToken ct = default)
    {
        var nicknameResult = Nickname.Create(nickname);
        if (nicknameResult.IsFailed)
        {
            return null;
        }

        var nicknameObject = nicknameResult.Value;

        var user = await context.Users
            .AsNoTracking()
            .Where(u => u.Nickname == nicknameObject)
            .Select(u => new
            {
                u.Nickname,
                u.JoinedDate
            })
            .FirstOrDefaultAsync(ct);

        if (user is null)
        {
            return null;
        }

        return new PublicUserProfileResponse(
            user.Nickname!.Value,
            DateOnly.FromDateTime(user.JoinedDate.UtcDateTime),
            DefaultUserStatus,
            DefaultOpinionsCount,
            DefaultReactionsCount,
            DefaultKarma);
    }

    public async Task<PrivateUserProfileResponse?> GetPrivateProfileByIdAsync(
        Guid userId,
        CancellationToken ct = default)
    {
        var user = await context.Users
            .AsNoTracking()
            .Where(u => u.Id == userId)
            .Select(u => new
            {
                u.Nickname,
                u.JoinedDate
            })
            .FirstOrDefaultAsync(ct);

        if (user is null)
        {
            return null;
        }

        var nicknameValue = user.Nickname?.Value;

        return new PrivateUserProfileResponse(
            nicknameValue,
            DateOnly.FromDateTime(user.JoinedDate.UtcDateTime),
            DefaultIsUsosVerified,
            nicknameValue,
            DefaultUserStatus);
    }
}