using System.Threading;
using System.Threading.Tasks;

using Application.Errors;

using Domain.Users;

using FluentResults;

namespace Application.Features.Users.Queries.GetPublicUserProfile;

public class GetPublicUserProfileQueryHandler(IUserQueryService userQueryService)
{
    public async Task<Result<PublicUserProfileResponse>> ExecuteAsync(
        GetPublicUserProfileQuery query,
        CancellationToken ct = default)
    {
        var slugResult = ProfileSlug.Parse(query.Slug);
        if (slugResult.IsFailed)
        {
            return Result.Fail(new ValidationError("Provided profile slug is invalid.")
                .CausedBy(slugResult.Errors));
        }

        var profile = await userQueryService.GetPublicProfileBySlugAsync(slugResult.Value, ct);

        if (profile is null)
        {
            return Result.Fail(new NotFoundError($"User with profile slug '{query.Slug}' was not found."));
        }

        return Result.Ok(profile);
    }
}