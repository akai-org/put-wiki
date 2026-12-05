using System;
using System.Threading;
using System.Threading.Tasks;

using Application.Abstractions;
using Application.Errors;
using Application.Features.Users.Queries;
using Application.Features.Users.Queries.GetPrivateUserProfile;

using FluentAssertions;

using Moq;

namespace PutWiki.UnitTests.Application;

public class GetPrivateUserProfileQueryHandlerTest
{
    private readonly Mock<IUserContext> _userContextMock;
    private readonly Mock<IUserQueryService> _userQueryServiceMock;
    private readonly GetPrivateUserProfileQueryHandler _sut;

    public GetPrivateUserProfileQueryHandlerTest()
    {
        _userContextMock = new Mock<IUserContext>();
        _userQueryServiceMock = new Mock<IUserQueryService>();
        _sut = new GetPrivateUserProfileQueryHandler(
            _userContextMock.Object,
            _userQueryServiceMock.Object);
    }

    [Fact]
    public async Task ExecuteAsync_WhenUserExists_ShouldReturnPrivateProfile()
    {
        // Arrange
        var userId = Guid.CreateVersion7();
        var expectedProfile = new PrivateUserProfileResponse(
            "Lolek",
            new DateTimeOffset(2026, 6, 15, 10, 0, 0, TimeSpan.Zero),
            "lolek-a1b2c3d4",
            "Aktywny");

        _userContextMock
            .Setup(x => x.UserId)
            .Returns(userId);

        _userQueryServiceMock
            .Setup(x => x.GetPrivateProfileByIdAsync(userId, It.IsAny<CancellationToken>()))
            .ReturnsAsync(expectedProfile);

        // Act
        var result = await _sut.ExecuteAsync(new GetPrivateUserProfileQuery(), CancellationToken.None);

        // Assert
        result.IsSuccess.Should().BeTrue();
        result.Value.Should().Be(expectedProfile);
    }

    [Fact]
    public async Task ExecuteAsync_WhenUserNotFound_ShouldReturnNotFoundError()
    {
        // Arrange
        var userId = Guid.CreateVersion7();

        _userContextMock
            .Setup(x => x.UserId)
            .Returns(userId);

        _userQueryServiceMock
            .Setup(x => x.GetPrivateProfileByIdAsync(userId, It.IsAny<CancellationToken>()))
            .ReturnsAsync((PrivateUserProfileResponse?)null);

        // Act
        var result = await _sut.ExecuteAsync(new GetPrivateUserProfileQuery(), CancellationToken.None);

        // Assert
        result.IsFailed.Should().BeTrue();
        result.Errors.Should().ContainSingle().Which.Should().BeOfType<NotFoundError>();
    }
}