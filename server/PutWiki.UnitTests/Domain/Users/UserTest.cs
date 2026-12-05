using System;

using Domain.Users;

using FluentAssertions;

namespace PutWiki.UnitTests.Domain.Users;

public class UserTest
{
    [Fact]
    public void Create_ShouldInitializeWithNullNicknameAndProfileSlug()
    {
        // Act
        var user = User.Create("hashed-usos-id", DateTimeOffset.UtcNow);

        // Assert
        user.Nickname.Should().BeNull();
        user.ProfileSlug.Should().BeNull();
    }

    [Fact]
    public void UpdateNickname_WithValidNickname_ShouldGenerateProfileSlug()
    {
        // Arrange
        var user = User.Create("hashed-usos-id", DateTimeOffset.UtcNow);
        var expectedSuffix = user.Id.ToString("N")[^ProfileSlug.SuffixLength..];

        // Act
        var result = user.UpdateNickname("Jan Kowalski");

        // Assert
        result.IsSuccess.Should().BeTrue();
        user.Nickname!.Value.Should().Be("Jan Kowalski");
        user.ProfileSlug!.Value.Should().Be($"jan-kowalski-{expectedSuffix}");
    }

    [Fact]
    public void UpdateNickname_WhenChangedAgain_ShouldRegeneratePrefixAndKeepSameSuffix()
    {
        // Arrange
        var user = User.Create("hashed-usos-id", DateTimeOffset.UtcNow);
        user.UpdateNickname("Jan Kowalski");
        var firstSlug = user.ProfileSlug!.Value;
        var expectedSuffix = user.Id.ToString("N")[^ProfileSlug.SuffixLength..];

        // Act
        var result = user.UpdateNickname("Łukasz Nowak");

        // Assert
        result.IsSuccess.Should().BeTrue();
        firstSlug.Should().EndWith($"-{expectedSuffix}");
        user.ProfileSlug.Value.Should().Be($"lukasz-nowak-{expectedSuffix}");
    }

    [Fact]
    public void UpdateNickname_WithInvalidNickname_ShouldNotModifyExistingProfileSlug()
    {
        // Arrange
        var user = User.Create("hashed-usos-id", DateTimeOffset.UtcNow);
        user.UpdateNickname("Jan Kowalski");
        var originalSlug = user.ProfileSlug;

        // Act
        var result = user.UpdateNickname("ab");

        // Assert
        result.IsFailed.Should().BeTrue();
        user.ProfileSlug.Should().Be(originalSlug);
    }
}