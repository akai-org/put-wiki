import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/AlertDialog';
import { Button } from '@/components/ui/Button';

interface DeleteOpinionButtonProps {
  isDeleting: boolean;
  onConfirm: () => void;
}

export function DeleteOpinionButton({ isDeleting, onConfirm }: DeleteOpinionButtonProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger
        className="relative cursor-pointer rounded-xs text-xs leading-normal text-content-danger after:absolute after:-inset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default disabled:opacity-60"
        disabled={isDeleting}
      >
        {isDeleting ? 'Usuwanie…' : 'Usuń opinię'}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Usunąć opinię?</AlertDialogTitle>
        <AlertDialogDescription>
          Twoja opinia zniknie ze strony razem z oddanymi na nią głosami. Tej operacji nie można
          cofnąć.
        </AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button
              className="border border-content-border text-content-foreground hover:bg-content-accent-soft hover:text-content-accent"
              type="button"
              variant="ghost"
            >
              Anuluj
            </Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button
              className="bg-content-danger text-white hover:bg-content-danger/90"
              onClick={onConfirm}
              type="button"
            >
              Usuń opinię
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
