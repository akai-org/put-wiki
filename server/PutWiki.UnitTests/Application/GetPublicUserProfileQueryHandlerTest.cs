using System;
using System.Threading;
using System.Threading.Tasks;

using Application.Errors;
using Application.Features.Users.Queries;
using Application.Features.Users.Queries.GetPublicUserProfile;

using Domain.Users;

using FluentAssertions;

using Moq;

namespace PutWiki.UnitTests.Application;

public class GetPublicUserProfileQueryHandlerTest
{
    private readonly Mock<IUserQueryService> _userQueryServiceMock;
    private readonly GetPublicUserProfileQueryHandler _sut;

    public GetPublicUserProfileQueryHandlerTest()
    {
        _userQueryServiceMock = new Mock<IUserQueryService>();
        _sut = new GetPublicUserProfileQueryHandler(_userQueryServiceMock.Object);
    }

    [Fact]
    public async Task ExecuteAsync_WhenUserExists_ShouldReturnPublicProfile()
    {
        // Arrange
        const string rawSlug = "lolek-a1b2c3d4";
        var parsedSlug = ProfileSlug.Parse(rawSlug).Value;
        var expectedProfile = new PublicUserProfileResponse(
            "Lolek",
            new DateTimeOffset(2026, 6, 15, 10, 0, 0, TimeSpan.Zero),
            "Aktywny",
            0,
            0,
            0);

        _userQueryServiceMock
            .Setup(x => x.GetPublicProfileBySlugAsync(parsedSlug, It.IsAny<CancellationToken>()))
            .ReturnsAsync(expectedProfile);

        // Act
        var result = await _sut.ExecuteAsync(new GetPublicUserProfileQuery(rawSlug), CancellationToken.None);

        // Assert
        result.IsSuccess.Should().BeTrue();
        result.Value.Should().Be(expectedProfile);
    }

    [Fact]
    public async Task ExecuteAsync_WhenUserNotFound_ShouldReturnNotFoundError()
    {
        // Arrange
        const string rawSlug = "nonexistent-a1b2c3d4";
        var parsedSlug = ProfileSlug.Parse(rawSlug).Value;

        _userQueryServiceMock
            .Setup(x => x.GetPublicProfileBySlugAsync(parsedSlug, It.IsAny<CancellationToken>()))
            .ReturnsAsync((PublicUserProfileResponse?)null);

        // Act
        var result = await _sut.ExecuteAsync(new GetPublicUserProfileQuery(rawSlug), CancellationToken.None);

        // Assert
        result.IsFailed.Should().BeTrue();
        result.Errors.Should().ContainSingle().Which.Should().BeOfType<NotFoundError>();
    }

    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    [InlineData("lolek")]
    [InlineData("Invalid-Slug-a1b2c3d4")]
    [InlineData("jan--kowalski-a1b2c3d4")]
    public async Task ExecuteAsync_WhenSlugHasInvalidFormat_ShouldReturnValidationErrorWithDomainReason(string slug)
    {
        // Act
        var result = await _sut.ExecuteAsync(new GetPublicUserProfileQuery(slug), CancellationToken.None);

        // Assert
        result.IsFailed.Should().BeTrue();
        var error = result.Errors.Should().ContainSingle().Which.Should().BeOfType<ValidationError>().Subject;
        error.Reasons.Should().ContainSingle().Which.Should().BeOfType<ProfileSlugInvalidFormatError>();
        _userQueryServiceMock.Verify(
            x => x.GetPublicProfileBySlugAsync(It.IsAny<ProfileSlug>(), It.IsAny<CancellationToken>()),
            Times.Never);
    }

    [Fact]
    public async Task ExecuteAsync_WhenSlugExceedsMaxLength_ShouldReturnValidationErrorWithTooLongReason()
    {
        // Arrange
        var longSlug = $"{new string('a', Nickname.MaxLength + 1)}-a1b2c3d4";

        // Act
        var result = await _sut.ExecuteAsync(new GetPublicUserProfileQuery(longSlug), CancellationToken.None);

        // Assert
        result.IsFailed.Should().BeTrue();
        var error = result.Errors.Should().ContainSingle().Which.Should().BeOfType<ValidationError>().Subject;
        error.Reasons.Should().ContainSingle().Which.Should().BeOfType<ProfileSlugTooLongError>();
        _userQueryServiceMock.Verify(
            x => x.GetPublicProfileBySlugAsync(It.IsAny<ProfileSlug>(), It.IsAny<CancellationToken>()),
            Times.Never);
    }
}