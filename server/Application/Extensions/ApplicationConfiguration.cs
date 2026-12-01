using Application.Features.AcademicTeachers.Queries;
using Application.Features.Users.Commands.ProvisionUser;
using Application.Features.Users.Commands.RefreshUserSession;
using Application.Features.Users.Commands.UpdateNickname;
using Application.Features.Users.Queries.GetPrivateUserProfile;
using Application.Features.Users.Queries.GetPublicUserProfile;
using Application.Mappings;

using Microsoft.Extensions.DependencyInjection;

namespace Application.Extensions;

public static class ApplicationConfiguration
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddAutoMapper(cfg =>
        {
            cfg.AddProfile<MappingsProfile>();
        });

        services.AddScoped<ProvisionUserCommandHandler>();
        services.AddScoped<RefreshSessionCommandHandler>();

        services.AddScoped<GetAcademicTeacherQueryHandler>();
        services.AddScoped<UpdateNicknameCommandHandler>();
        services.AddScoped<GetPublicUserProfileQueryHandler>();
        services.AddScoped<GetPrivateUserProfileQueryHandler>();

        return services;
    }
}