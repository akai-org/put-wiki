using System;

using Domain.Users;

using FluentAssertions;

namespace PutWiki.UnitTests.Domain.Users;

public class ProfileSlugTest
{
    private static readonly Guid SampleUserId = Guid.Parse("01950000-0000-7000-8000-0000a1b2c3d4");

    [Theory]
    [InlineData("Lolek", "lolek-a1b2c3d4")]
    [InlineData("Jan Kowalski", "jan-kowalski-a1b2c3d4")]
    [InlineData("Jan-Kowalski", "jan-kowalski-a1b2c3d4")]
    [InlineData("Jan_Kowalski", "jan-kowalski-a1b2c3d4")]
    [InlineData("Łukasz Żółć", "lukasz-zolc-a1b2c3d4")]
    [InlineData("ąćęłńóśźż", "acelnoszz-a1b2c3d4")]
    [InlineData("Kraków123", "krakow123-a1b2c3d4")]
    [InlineData("a_b-c d", "a-b-c-d-a1b2c3d4")]
    public void Create_WithValidNicknameAndUserId_ShouldReturnExpectedSlug(string rawNickname, string expectedSlug)
    {
        // Arrange
        var nickname = Nickname.Create(rawNickname).Value;

        // Act
        var slug = ProfileSlug.Create(nickname, SampleUserId);

        // Assert
        slug.Should().NotBeNull();
        slug.Value.Should().Be(expectedSlug);
        ProfileSlug.Parse(slug.Value).IsSuccess.Should().BeTrue();
    }

    [Theory]
    [InlineData("αβγ")]
    [InlineData("α-β")]
    [InlineData("α_β")]
    [InlineData("日本語")]
    public void Create_WhenSlugifiedNicknameIsEmpty_ShouldReturnNull(string rawNickname)
    {
        // Arrange
        var nickname = Nickname.Create(rawNickname).Value;

        // Act
        var slug = ProfileSlug.Create(nickname, SampleUserId);

        // Assert
        slug.Should().BeNull();
    }

    [Fact]
    public void Create_WithMixedNonLatinAndAsciiCharacters_ShouldTrimLeadingAndTrailingHyphens()
    {
        // Arrange
        var nickname = Nickname.Create("α-abc-β").Value;

        // Act
        var slug = ProfileSlug.Create(nickname, SampleUserId);

        // Assert
        slug.Should().NotBeNull();
        slug.Value.Should().Be("abc-a1b2c3d4");
    }

    [Fact]
    public void Create_WithMaxLengthNickname_ShouldProduceValidSlugWithinMaxLength()
    {
        // Arrange
        var nickname = Nickname.Create(new string('ą', Nickname.MaxLength)).Value;

        // Act
        var slug = ProfileSlug.Create(nickname, SampleUserId);

        // Assert
        slug.Should().NotBeNull();
        slug.Value.Length.Should().Be(ProfileSlug.MaxLength);
        ProfileSlug.Parse(slug.Value).IsSuccess.Should().BeTrue();
    }

    [Fact]
    public void Create_WithTwoUsersSharingSameTimestampPrefixInUuidV7_ShouldProduceDifferentSlugs()
    {
        // Arrange
        var nickname = Nickname.Create("Jan Kowalski").Value;
        var userId1 = Guid.Parse("01950000-0000-7000-8000-000011111111");
        var userId2 = Guid.Parse("01950000-0000-7000-8000-000022222222");

        // Act
        var slug1 = ProfileSlug.Create(nickname, userId1);
        var slug2 = ProfileSlug.Create(nickname, userId2);

        // Assert
        slug1.Should().NotBeNull();
        slug2.Should().NotBeNull();
        slug1.Value.Should().Be("jan-kowalski-11111111");
        slug2.Value.Should().Be("jan-kowalski-22222222");
        slug1.Should().NotBe(slug2);
    }

    [Fact]
    public void Create_WithNullNickname_ShouldThrowArgumentNullException()
    {
        // Act
        Action act = () => ProfileSlug.Create(null!, SampleUserId);

        // Assert
        act.Should().Throw<ArgumentNullException>();
    }

    [Fact]
    public void Create_WithEmptyUserId_ShouldThrowArgumentException()
    {
        // Arrange
        var nickname = Nickname.Create("Lolek").Value;

        // Act
        Action act = () => ProfileSlug.Create(nickname, Guid.Empty);

        // Assert
        act.Should().Throw<ArgumentException>();
    }

    [Fact]
    public void ToString_ShouldReturnUnderlyingValue()
    {
        // Arrange
        var nickname = Nickname.Create("Jan Kowalski").Value;
        var slug = ProfileSlug.Create(nickname, SampleUserId);

        // Act
        var result = slug!.ToString();

        // Assert
        result.Should().Be("jan-kowalski-a1b2c3d4");
    }

    [Theory]
    [InlineData("lolek-a1b2c3d4")]
    [InlineData("jan-kowalski-00000000")]
    [InlineData("user-deadbeef")]
    [InlineData("a-12345678")]
    public void Parse_WithValidSlug_ShouldSucceed(string validSlug)
    {
        // Act
        var result = ProfileSlug.Parse(validSlug);

        // Assert
        result.IsSuccess.Should().BeTrue();
        result.Value.Value.Should().Be(validSlug);
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("   ")]
    [InlineData("lolek")]
    [InlineData("Jan-Kowalski-a1b2c3d4")]
    [InlineData("jan_kowalski-a1b2c3d4")]
    [InlineData("jan--kowalski-a1b2c3d4")]
    [InlineData("-jan-a1b2c3d4")]
    [InlineData("jan-a1b2c3d4-")]
    [InlineData("jan-1234567")]
    [InlineData("jan-123456789")]
    [InlineData("jan-zzzzzzzz")]
    [InlineData("a1b2c3d4")]
    public void Parse_WithInvalidFormat_ShouldReturnInvalidFormatError(string? invalidSlug)
    {
        // Act
        var result = ProfileSlug.Parse(invalidSlug);

        // Assert
        result.IsFailed.Should().BeTrue();
        result.Errors.Should().ContainSingle().Which.Should().BeOfType<ProfileSlugInvalidFormatError>();
    }

    [Fact]
    public void Parse_WhenSlugExceedsMaxLength_ShouldReturnTooLongError()
    {
        // Arrange
        var longPrefix = new string('a', Nickname.MaxLength + 1);
        var longSlug = $"{longPrefix}-a1b2c3d4";

        // Act
        var result = ProfileSlug.Parse(longSlug);

        // Assert
        result.IsFailed.Should().BeTrue();
        result.Errors.Should().ContainSingle().Which.Should().BeOfType<ProfileSlugTooLongError>();
    }

    [Fact]
    public void Equals_TwoInstancesWithSameValue_ShouldBeEqual()
    {
        // Arrange
        var slug1 = ProfileSlug.Parse("jan-kowalski-a1b2c3d4").Value;
        var slug2 = ProfileSlug.Parse("jan-kowalski-a1b2c3d4").Value;

        // Assert
        slug1.Should().Be(slug2);
        (slug1 == slug2).Should().BeTrue();
    }
}