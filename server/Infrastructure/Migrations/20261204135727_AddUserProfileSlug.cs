using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddUserProfileSlug : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "profile_slug",
                table: "users",
                type: "character varying(39)",
                maxLength: 39,
                nullable: true);

            migrationBuilder.Sql(
                """
                UPDATE users
                SET profile_slug =
                    COALESCE(
                        NULLIF(
                            btrim(
                                regexp_replace(
                                    btrim(
                                        regexp_replace(
                                            translate(lower(nickname::text), 'ąćęłńóśźżĄĆĘŁŃÓŚŹŻ', 'acelnoszzacelnoszz'),
                                            '[^a-z0-9\s_-]',
                                            '',
                                            'g'
                                        )
                                    ),
                                    '[\s_-]+',
                                    '-',
                                    'g'
                                ),
                                '-'
                            ),
                            ''
                        ),
                        'user'
                    ) || '-' || right(replace(id::text, '-', ''), 8)
                WHERE nickname IS NOT NULL AND profile_slug IS NULL;
                """);

            migrationBuilder.CreateIndex(
                name: "ix_users_profile_slug",
                table: "users",
                column: "profile_slug",
                unique: true,
                filter: "\"profile_slug\" IS NOT NULL");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "ix_users_profile_slug",
                table: "users");

            migrationBuilder.DropColumn(
                name: "profile_slug",
                table: "users");
        }
    }
}
