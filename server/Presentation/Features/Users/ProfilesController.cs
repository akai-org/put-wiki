using System.Threading;
using System.Threading.Tasks;

using Application.Features.Users.Queries.GetPublicUserProfile;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

using Presentation.Common;

namespace Presentation.Features.Users;

public class ProfilesController(
    GetPublicUserProfileQueryHandler getPublicUserProfileQueryHandler) : BaseApiController
{
    [AllowAnonymous]
    [HttpGet("{slug}")]
    [ProducesResponseType(typeof(PublicUserProfileResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetPublicProfile([FromRoute] string slug, CancellationToken ct)
    {
        var query = new GetPublicUserProfileQuery(slug);
        var result = await getPublicUserProfileQueryHandler.ExecuteAsync(query, ct);

        return HandleResult(result);
    }
}