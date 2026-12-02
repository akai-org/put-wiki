using System.Threading;
using System.Threading.Tasks;

using Application.Features.Users.Queries.GetPublicUserProfile;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Presentation.Controllers;

public class ProfilesController(
    GetPublicUserProfileQueryHandler getPublicUserProfileQueryHandler) : BaseApiController
{
    [AllowAnonymous]
    [HttpGet("{nickname}")]
    [ProducesResponseType(typeof(PublicUserProfileResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetPublicProfile([FromRoute] string nickname, CancellationToken ct)
    {
        var query = new GetPublicUserProfileQuery(nickname);
        var result = await getPublicUserProfileQueryHandler.ExecuteAsync(query, ct);

        return HandleResult(result);
    }
}