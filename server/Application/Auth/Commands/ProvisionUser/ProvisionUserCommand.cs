namespace Application.Auth.Commands.ProvisionUser;

public sealed record ProvisionUserCommand(string OauthToken, string OauthVerifier);