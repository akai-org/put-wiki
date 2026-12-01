using System;
using System.Threading;
using System.Threading.Tasks;

using Application.Errors;
using Application.Features.Users.Queries;
using Application.Features.Users.Queries.GetPublicUserProfile;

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
        var expectedProfile = new PublicUserProfileResponse(
            "Lolek",
            new DateOnly(2026, 6, 15),
            "Aktywny",
            0,
            0,
            0);

        _userQueryServiceMock
            .Setup(x => x.GetPublicProfileByNicknameAsync("Lolek", It.IsAny<CancellationToken>()))
            .ReturnsAsync(expectedProfile);

        // Act
        var result = await _sut.ExecuteAsync(new GetPublicUserProfileQuery("Lolek"), CancellationToken.None);

        // Assert
        result.IsSuccess.Should().BeTrue();
        result.Value.Should().Be(expectedProfile);
    }

    [Fact]
    public async Task ExecuteAsync_WhenUserNotFound_ShouldReturnNotFoundError()
    {
        // Arrange
        _userQueryServiceMock
            .Setup(x => x.GetPublicProfileByNicknameAsync("NonExistent", It.IsAny<CancellationToken>()))
            .ReturnsAsync((PublicUserProfileResponse?)null);

        // Act
        var result = await _sut.ExecuteAsync(new GetPublicUserProfileQuery("NonExistent"), CancellationToken.None);

        // Assert
        result.IsFailed.Should().BeTrue();
        result.Errors.Should().ContainSingle().Which.Should().BeOfType<NotFoundError>();
    }

    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    public async Task ExecuteAsync_WhenNicknameIsBlank_ShouldReturnValidationError(string nickname)
    {
        // Act
        var result = await _sut.ExecuteAsync(new GetPublicUserProfileQuery(nickname), CancellationToken.None);

        // Assert
        result.IsFailed.Should().BeTrue();
        result.Errors.Should().ContainSingle().Which.Should().BeOfType<ValidationError>();
        _userQueryServiceMock.Verify(
            x => x.GetPublicProfileByNicknameAsync(It.IsAny<string>(), It.IsAny<CancellationToken>()),
            Times.Never);
    }
}