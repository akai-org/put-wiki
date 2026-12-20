import { useId, useState, type FormEvent } from 'react';
import { CircleAlert, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { NicknameSchema } from '../nicknameSchema';

interface NicknameFormProps {
  initialNickname: string;
  isSaving: boolean;
  errorMessage: string | null; // from server: 409, 400 or no connection
  onSubmit: (nickname: string) => void;
}

export default function NicknameForm({
  initialNickname,
  isSaving,
  errorMessage,
  onSubmit,
}: NicknameFormProps) {
  const inputId = useId();
  const messageId = useId();
  const [value, setValue] = useState(initialNickname);
  const [submittedValue, setSubmittedValue] = useState<string | null>(null);

  const result = NicknameSchema.safeParse(value);
  const isChanged = value.trim() !== initialNickname;
  const canSave = isChanged && result.success && !isSaving;

  const validationMessage = isChanged && !result.success ? result.error.issues[0].message : null;
  // server error belongs to the value we sent, after editing it is not true anymore
  const serverMessage = value.trim() === submittedValue ? errorMessage : null;
  const message = validationMessage ?? serverMessage;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave || !result.success) return;

    setSubmittedValue(result.data);
    onSubmit(result.data);
  }

  return (
    <form className="mt-5 flex flex-col gap-2" noValidate onSubmit={handleSubmit}>
      <label className="text-sm font-semibold" htmlFor={inputId}>
        Twój pseudonim
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="relative w-full sm:w-97.5">
          <Input
            aria-describedby={message ? messageId : undefined}
            aria-invalid={message ? true : undefined}
            autoComplete="nickname"
            className="h-11.5 pr-10"
            id={inputId}
            onChange={(event) => setValue(event.target.value)}
            value={value}
          />
          <Pencil
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
        </div>
        <Button className="h-10.75 w-40 font-semibold" disabled={!canSave} type="submit">
          {isSaving ? 'Zapisywanie...' : 'Zapisz pseudonim'}
        </Button>
      </div>
      {message ? (
        <p className="flex items-center gap-2 text-sm font-semibold" id={messageId} role="alert">
          <CircleAlert aria-hidden="true" className="size-4 shrink-0 text-destructive" />
          {message}
        </p>
      ) : null}
    </form>
  );
}
