import { isAxiosError } from 'axios';

function getNicknameErrorMessage(error: unknown) {
  if (isAxiosError(error) && error.response?.status === 409) {
    return 'Ten pseudonim jest już zajęty';
  }
  if (isAxiosError(error) && error.response?.status === 400) {
    return 'Ten pseudonim nie spełnia zasad. Popraw go i spróbuj ponownie';
  }
  return 'Nie udało się zapisać pseudonimu. Sprawdź połączenie i spróbuj ponownie';
}

export { getNicknameErrorMessage };
