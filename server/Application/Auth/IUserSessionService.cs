using System;
using System.Threading.Tasks;

namespace Application.Auth;

public interface IUserSessionService
{
    SessionTokens CreateSession(Guid userId);
    Task<SessionTokens?> RefreshSession(string rawRefreshTokenString);
}