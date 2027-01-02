using System.Threading;
using System.Threading.Tasks;

using Application.Features.Users.Commands.UpdateNickname;
using Application.Features.Users.Queries.GetPrivateUserProfile;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

using Presentation.Common;

namespace Presentation.Features.Users;

public class UsersController(
    UpdateNicknameCommandHandler updateNicknameCommandHandler,
    GetPrivateUserProfileQueryHandler getPrivateUserProfileQueryHandler) : BaseApiController
{
    [Authorize]
    [HttpGet("me")]
    [ProducesResponseType(typeof(PrivateUserProfileResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetMyProfile(CancellationToken ct)
    {
        var query = new GetPrivateUserProfileQuery();
        var result = await getPrivateUserProfileQueryHandler.ExecuteAsync(query, ct);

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