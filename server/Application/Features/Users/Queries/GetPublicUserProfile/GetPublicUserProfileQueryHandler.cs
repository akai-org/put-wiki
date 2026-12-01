using System.Threading;
using System.Threading.Tasks;

using Application.Errors;

using FluentResults;

namespace Application.Features.Users.Queries.GetPublicUserProfile;

public class GetPublicUserProfileQueryHandler(IUserQueryService userQueryService)
{
    public async Task<Result<PublicUserProfileResponse>> ExecuteAsync(
        GetPublicUserProfileQuery query,
        CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(query.Nickname))
        {
            return Result.Fail(new ValidationError("Provided nickname is invalid."));
        }

        var profile = await userQueryService.GetPublicProfileByNicknameAsync(query.Nickname, ct);

        if (profile is null)
        {
            return Result.Fail(new NotFoundError($"User with nickname '{query.Nickname}' was not found."));
        }

        return Result.Ok(profile);
    }
}