import { Button } from '@/components/ui/Button';
import { type ErrorComponentProps, useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

function getErrorMessage(error: unknown): string {
  if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof error.message === 'string'
  ) {
    return error.message;
  }

  return 'An unexpected error occurred.';
}

function getErrorStatus(error: unknown): string {
  if (
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    (typeof error.status === 'string' || typeof error.status === 'number')
  ) {
    return String(error.status);
  }

  return '500';
}

export default function GlobalErrorPage({ error, info }: ErrorComponentProps) {
  useEffect(() => {
    console.error(`Stack trace: ${info}`);
  }, [info]);

  const navigate = useNavigate();

  return (
    <div className="flex size-full flex-col items-center justify-center p-6">
      <h1 className="text-6xl font-bold text-destructive">{getErrorStatus(error)}</h1>
      <div>
        <code>{getErrorMessage(error)}</code>
      </div>

      <Button onClick={() => navigate({ to: '/' })} variant="secondary">
        Go back to home
      </Button>
    </div>
  );
}
