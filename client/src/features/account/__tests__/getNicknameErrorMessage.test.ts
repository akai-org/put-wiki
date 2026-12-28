import { AxiosError, type AxiosResponse } from 'axios';
import { describe, expect, it } from 'vitest';
import { getNicknameErrorMessage } from '../utils/getNicknameErrorMessage';

function errorWithStatus(status: number) {
  return new AxiosError('Request failed', 'ERR_BAD_REQUEST', undefined, undefined, {
    status,
  } as AxiosResponse);
}

describe('getNicknameErrorMessage', () => {
  it.each([
    { status: 409, message: /już zajęty/i },
    { status: 400, message: /nie spełnia zasad/i },
  ])('should explain $status error', ({ status, message }) => {
    expect(getNicknameErrorMessage(errorWithStatus(status))).toMatch(message);
  });

  it('should ask to try again when there is no response', () => {
    expect(getNicknameErrorMessage(new AxiosError('Network Error'))).toMatch(/spróbuj ponownie/i);
  });
});
