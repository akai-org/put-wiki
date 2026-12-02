using System;
using System.Threading;
using System.Threading.Tasks;

using Application.Abstractions;
using Application.Errors;

using FluentResults;

namespace Application.Features.Users.Queries.GetPrivateUserProfile;

public class GetPrivateUserProfileQueryHandler(
    IUserContext userContext,
    IUserQueryService userQueryService)
{
    public async Task<Result<PrivateUserProfileResponse>> ExecuteAsync(
        GetPrivateUserProfileQuery query,
        CancellationToken ct = default)
    {
        Guid userId = userContext.UserId;
        var profile = await userQueryService.GetPrivateProfileByIdAsync(userId, ct);

        if (profile is null)
        {
            return Result.Fail(new NotFoundError($"User with ID '{userId}' was not found."));
        }

        return Result.Ok(profile);
    }
}