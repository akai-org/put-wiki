using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

using Domain.Users;

using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Features.Users;

public class UserRepository(AppDbContext context) : IUserRepository
{

    public Task<User?> GetByHashedUsosIdAsync(string hashedUsosId, CancellationToken cancellationToken = default)
    {
        return context.Users.SingleOrDefaultAsync(u => u.HashedUsosId == hashedUsosId, cancellationToken);
    }

    public Task<User?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return context.Users.SingleOrDefaultAsync(u => u.Id == id, cancellationToken);
    }

    public async Task<bool> ExistsWithNicknameAsync(string nickname, Guid excludedUserId, CancellationToken cancellationToken = default)
    {
        var nicknameObjectResult = Nickname.Create(nickname);

        if (nicknameObjectResult.IsFailed)
        {
            return false;
        }

        var nicknameObject = nicknameObjectResult.Value;

        return await context.Users.AnyAsync(
            u => u.Id != excludedUserId && u.Nickname == nicknameObject,
            cancellationToken);
    }

    public void Add(User user)
    {
        context.Users.Add(user);
    }
}