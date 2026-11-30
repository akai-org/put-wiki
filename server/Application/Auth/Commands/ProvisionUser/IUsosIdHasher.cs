namespace Application.Auth.Commands.ProvisionUser;

public interface IUsosIdHasher
{
    string Hash(string rawUsosId);
}