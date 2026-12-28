import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { CircleAlert, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { NicknameSchema, queries } from '@/lib/auth';
import { showToast } from '@/utils/showToasts';
import { useUpdateNickname } from '../api/useUpdateNickname';
import { getNicknameErrorMessage } from '../utils/getNicknameErrorMessage';

export default function NicknameForm() {
  const { data: user } = useSuspenseQuery(queries.user());
  const { mutate, isPending, error, reset } = useUpdateNickname();
  const { showSuccessToast } = showToast();

  const currentNickname = user?.nickname ?? '';
  const [value, setValue] = useState(currentNickname);

  const result = NicknameSchema.safeParse(value);
  const isChanged = value.trim() !== currentNickname;
  const canSave = isChanged && result.success && !isPending;

  const validationMessage = isChanged && !result.success ? result.error.issues[0].message : null;
  const message = validationMessage ?? (error ? getNicknameErrorMessage(error) : null);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setValue(event.target.value);
    if (error) reset();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave || !result.success) return;

    mutate(result.data, {
      onSuccess: () => showSuccessToast('Pseudonim został zapisany'),
    });
  }

  return (
    <form className="mt-5 flex flex-col gap-2" noValidate onSubmit={handleSubmit}>
      <label className="text-sm font-semibold" htmlFor="nickname">
        Twój pseudonim
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="relative w-full sm:w-97.5">
          <Input
            aria-describedby={message ? 'nickname-error' : undefined}
            aria-invalid={!!message}
            autoComplete="nickname"
            className="h-11.5 border-surface-border bg-surface pr-10 text-surface-foreground shadow-none"
            id="nickname"
            onChange={handleChange}
            value={value}
          />
          <Pencil
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-surface-muted-foreground"
          />
        </div>
        <Button
          className="h-10.75 w-40 bg-surface-action font-semibold text-surface-action-foreground hover:bg-surface-action/90"
          disabled={!canSave}
          type="submit"
        >
          {isPending ? 'Zapisywanie...' : 'Zapisz pseudonim'}
        </Button>
      </div>
      {message ? (
        <p
          className="flex items-center gap-2 text-sm font-semibold text-danger"
          id="nickname-error"
          role="alert"
        >
          <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
          {message}
        </p>
      ) : null}
    </form>
  );
}
