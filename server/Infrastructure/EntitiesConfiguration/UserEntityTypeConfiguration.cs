using Domain.Users;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.EntitiesConfiguration;

public class UserEntityTypeConfiguration : IEntityTypeConfiguration<User>
{
    public void Configure(EntityTypeBuilder<User> builder)
    {
        builder.HasKey(x => x.Id);
        builder.Property(x => x.HashedUsosId).IsRequired();
        builder.HasIndex(x => x.HashedUsosId).IsUnique();

        builder.Property(x => x.Nickname)
            .HasConversion(
                n => n != null ? n.Value : null,
                v => v != null ? Nickname.Create(v).Value : null)
            .HasMaxLength(Nickname.MaxLength)
            .IsRequired(false)
            .HasColumnType("citext");

        builder.HasIndex(x => x.Nickname)
            .IsUnique()
            .HasFilter("\"nickname\" IS NOT NULL");

        builder.Property(x => x.ProfileSlug)
            .HasConversion(
                s => s != null ? s.Value : null,
                v => v != null ? ProfileSlug.Parse(v).Value : null)
            .HasColumnName("profile_slug")
            .HasMaxLength(ProfileSlug.MaxLength)
            .IsRequired(false);

        builder.HasIndex(x => x.ProfileSlug)
            .IsUnique()
            .HasFilter("\"profile_slug\" IS NOT NULL");
    }
}