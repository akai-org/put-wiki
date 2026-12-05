using System;
using System.Threading.Tasks;

using Domain.Users;

using FluentAssertions;

using Infrastructure;
using Infrastructure.Services;

using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace PutWiki.UnitTests.Infrastructure.Services;

public class UserQueryServiceTest
{
    [Fact]
    public async Task GetPublicProfileBySlugAsync_WhenUserExists_ShouldReturnPublicProfile()
    {
        // Arrange
        await using var connection = new SqliteConnection("Filename=:memory:");
        await connection.OpenAsync();
        await using var context = CreateContext(connection);

        var user = User.Create("usos-1", new DateTimeOffset(2026, 6, 15, 10, 0, 0, TimeSpan.Zero));
        user.UpdateNickname("Łukasz Żółć").IsSuccess.Should().BeTrue();
        context.Users.Add(user);
        await context.SaveChangesAsync();

        var sut = new UserQueryService(context);

        // Act
        var result = await sut.GetPublicProfileBySlugAsync(user.ProfileSlug!);

        // Assert
        result.Should().NotBeNull();
        result.Nickname.Should().Be("Łukasz Żółć");
        result.JoinedAt.Should().Be(new DateTimeOffset(2026, 6, 15, 10, 0, 0, TimeSpan.Zero));
        result.UserStatus.Should().Be("Aktywny");
        result.Opinions.Should().Be(0);
        result.Reactions.Should().Be(0);
        result.Karma.Should().Be(0);
    }

    [Fact]
    public async Task GetPublicProfileBySlugAsync_WhenUserDoesNotExist_ShouldReturnNull()
    {
        // Arrange
        await using var connection = new SqliteConnection("Filename=:memory:");
        await connection.OpenAsync();
        await using var context = CreateContext(connection);

        var sut = new UserQueryService(context);
        var slug = ProfileSlug.Parse("nonexistent-a1b2c3d4").Value;

        // Act
        var result = await sut.GetPublicProfileBySlugAsync(slug);

        // Assert
        result.Should().BeNull();
    }

    [Fact]
    public async Task GetPrivateProfileByIdAsync_WhenUserHasNickname_ShouldReturnNicknameAndProfileSlug()
    {
        // Arrange
        await using var connection = new SqliteConnection("Filename=:memory:");
        await connection.OpenAsync();
        await using var context = CreateContext(connection);

        var user = User.Create("usos-1", new DateTimeOffset(2026, 6, 15, 10, 0, 0, TimeSpan.Zero));
        user.UpdateNickname("Jan Kowalski").IsSuccess.Should().BeTrue();
        context.Users.Add(user);
        await context.SaveChangesAsync();

        var sut = new UserQueryService(context);

        // Act
        var result = await sut.GetPrivateProfileByIdAsync(user.Id);

        // Assert
        result.Should().NotBeNull();
        result.Nickname.Should().Be("Jan Kowalski");
        result.ProfileSlug.Should().Be(user.ProfileSlug!.Value);
        result.JoinedAt.Should().Be(new DateTimeOffset(2026, 6, 15, 10, 0, 0, TimeSpan.Zero));
        result.UserStatus.Should().Be("Aktywny");
    }

    [Fact]
    public async Task GetPrivateProfileByIdAsync_WhenUserHasNoNickname_ShouldReturnNullNicknameAndProfileSlug()
    {
        // Arrange
        await using var connection = new SqliteConnection("Filename=:memory:");
        await connection.OpenAsync();
        await using var context = CreateContext(connection);

        var user = User.Create("usos-2", new DateTimeOffset(2026, 6, 16, 10, 0, 0, TimeSpan.Zero));
        context.Users.Add(user);
        await context.SaveChangesAsync();

        var sut = new UserQueryService(context);

        // Act
        var result = await sut.GetPrivateProfileByIdAsync(user.Id);

        // Assert
        result.Should().NotBeNull();
        result.Nickname.Should().BeNull();
        result.ProfileSlug.Should().BeNull();
        result.JoinedAt.Should().Be(new DateTimeOffset(2026, 6, 16, 10, 0, 0, TimeSpan.Zero));
    }

    private static AppDbContext CreateContext(SqliteConnection connection)
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseSqlite(connection)
            .Options;

        var context = new AppDbContext(options);
        context.Database.EnsureCreated();
        return context;
    }
}