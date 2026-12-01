using System.Threading;
using System.Threading.Tasks;

using Application.Features.Users.Commands.UpdateNickname;
using Application.Features.Users.Queries.GetPrivateUserProfile;
using Application.Features.Users.Queries.GetPublicUserProfile;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Presentation.Controllers;

public class UsersController(
    UpdateNicknameCommandHandler updateNicknameCommandHandler,
    GetPublicUserProfileQueryHandler getPublicUserProfileQueryHandler,
    GetPrivateUserProfileQueryHandler getPrivateUserProfileQueryHandler) : BaseApiController
{
    [Authorize]
    [HttpGet("me")]
    [ProducesResponseType(typeof(PrivateUserProfileResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetMyProfile(CancellationToken ct)
    {
        var result = await getPrivateUserProfileQueryHandler.ExecuteAsync(ct);

        return HandleResult(result);
    }

    [AllowAnonymous]
    [HttpGet("{nickname}")]
    [ProducesResponseType(typeof(PublicUserProfileResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetPublicProfile(string nickname, CancellationToken ct)
    {
        var query = new GetPublicUserProfileQuery(nickname);
        var result = await getPublicUserProfileQueryHandler.ExecuteAsync(query, ct);

        return HandleResult(result);
    }

    [Authorize]
    [HttpPatch("me/nickname")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status409Conflict)]
    public async Task<IActionResult> UpdateNickname(
        [FromBody] UpdateNicknameRequest request,
        CancellationToken ct)
    {
        var command = new UpdateNicknameCommand(request.Nickname);
        var result = await updateNicknameCommandHandler.ExecuteAsync(command, ct);

        return HandleResult(result);
    }
}

public sealed record UpdateNicknameRequest(string Nickname);