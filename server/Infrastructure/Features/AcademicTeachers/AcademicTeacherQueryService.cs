using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

using Application.Features.AcademicTeachers.Queries;

using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Features.AcademicTeachers;

public class AcademicTeacherQueryService(AppDbContext context) : IAcademicTeacherQueryService
{
    public async Task<AcademicTeacherResponse?> GetAcademicTeacherByIdAsync(Guid id, CancellationToken ct = default)
    {
        return await context.AcademicTeachers
            .AsNoTracking()
            .Where(t => t.Id == id)
            .Select(t => new AcademicTeacherResponse(
                t.Id.ToString(),
                t.Slug.ToString(),
              new AcademicTeacherBaseInfoDto(
                  t.Name,
                  string.Join(" ", t.Degrees),
                  t.PhotoUrl
              ),
              new AcademicTeacherContactInfoDto(
                  t.Email,
                  t.PhoneNumber,
                  t.WebsiteUrl
              ),
              t.Description
            ))
            .FirstOrDefaultAsync((ct));
    }
}