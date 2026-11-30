using System;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using Application.Abstractions;
using Application.Auth;
using Application.Features.AcademicTeachers.Queries;
using Application.Features.Users.Commands.ProvisionUser;
using Application.Features.Users.Queries;

using Domain.AcademicTeachers;
using Domain.Users;

using Infrastructure.Auth;
using Infrastructure.Auth.Configuration;
using Infrastructure.Clients;
using Infrastructure.Repositories;
using Infrastructure.Services;

using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;

namespace Infrastructure.Extensions;

public static partial class InfrastructureConfiguration
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddDbContext<AppDbContext>(options =>
            options
                .UseNpgsql(configuration.GetConnectionString("DefaultConnection"))
                .UseSnakeCaseNamingConvention()
        );
        services.AddScoped<IUnitOfWork>(provider => provider.GetRequiredService<AppDbContext>());

        services.AddMemoryCache();
        services.AddHttpClient<IUsosHttpClient, UsosHttpClient>();

        services.AddScoped<IUserRepository, UserRepository>();
        services.AddScoped<IUserQueryService, UserQueryService>();
        services.AddSingleton<IUsosIdHasher, HmacUsosIdHasher>();

        services.AddSingleton(TimeProvider.System);

        services.AddScoped<IAcademicTeacherQueryService, AcademicTeacherQueryService>();
        services.AddScoped<IAcademicTeacherRepository, AcademicTeacherRepository>();

        services.AddUsosOAuth(configuration);
        services.AddJwtAuth(configuration);

        return services;
    }

    private static void AddJwtAuth(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddOptions<JwtSettings>()
            .Bind(configuration.GetSection(JwtSettings.SectionName))
            .Validate(settings =>
            {
                var validator = new JwtTokensSettingsValidator();
                var validationResult = validator.Validate(settings);
                if (!validationResult.IsValid)
                {
                    throw new OptionsValidationException(
                        "JwtSettings",
                        typeof(JwtSettings),
                        validationResult.Errors.Select(e => e.ErrorMessage)
                    );
                }
                return true;
            })
            .ValidateOnStart();

        services.AddOptions<JwtBearerOptions>(JwtBearerDefaults.AuthenticationScheme)
            .Configure<IOptions<JwtSettings>>((options, jwtOptions) =>
            {
                var settings = jwtOptions.Value;

                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidIssuer = settings.Issuer,

                    ValidateAudience = true,
                    ValidAudience = settings.Audience,

                    ValidateIssuerSigningKey = true,
                    IssuerSigningKey = new SymmetricSecurityKey(
                        Encoding.UTF8.GetBytes(settings.SecretKey)),

                    ValidateLifetime = true,
                    ClockSkew = TimeSpan.Zero
                };
            });

        services.AddScoped<IUserSessionService, JwtUserSessionService>();
    }

    private static void AddUsosOAuth(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddOptions<UsosOAuthSettings>()
            .Bind(configuration.GetSection(UsosOAuthSettings.SectionName))
            .Validate(settings =>
            {
                var validator = new UsosOAuthSettingsValidator();
                var validationResult = validator.Validate(settings);
                if (!validationResult.IsValid)
                {
                    throw new OptionsValidationException(
                        "UsosOAuthSettings",
                        typeof(UsosOAuthSettings),
                        validationResult.Errors.Select(e => e.ErrorMessage)
                    );
                }
                return true;
            })
            .ValidateOnStart();

        services.AddScoped<IUsosOAuthService, UsosOAuthService>();
    }

    // NOTE: don't use this method in PRODUCTION enviroment to apply migrations during app startup.
    public static async Task ApplyDatabaseMigrationsAsync(this IServiceProvider services)
    {
        using var scope = services.CreateScope();

        try
        {
            var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            await dbContext.Database.MigrateAsync();
        }
        catch (Exception ex)
        {

            var logger = scope.ServiceProvider.GetRequiredService<ILogger<AppDbContext>>();
            LogAnErrorOccurredWhileMigratingTheDatabase(logger, ex);
            throw;
        }
    }

    [LoggerMessage(Level = LogLevel.Critical, Message = "An error occurred while migrating the database.")]
    static partial void LogAnErrorOccurredWhileMigratingTheDatabase(ILogger logger, Exception ex);
}