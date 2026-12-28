import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/AlertDialog';
import { Button } from '@/components/ui/Button';

// TODO: connect with backend when the endpoint exists
export default function DeleteAccountDialog() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          className="h-10.75 border-danger bg-surface px-6 text-danger shadow-none hover:bg-danger/10 hover:text-danger dark:border-danger"
          type="button"
          variant="outline"
        >
          Usuń konto
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="border-surface-border bg-surface text-surface-foreground">
        <AlertDialogHeader>
          <AlertDialogTitle>Usunąć konto na stałe?</AlertDialogTitle>
          <AlertDialogDescription className="text-surface-muted-foreground">
            To działanie jest nieodwracalne.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button
              className="border-surface-border bg-surface text-surface-foreground shadow-none hover:bg-tag hover:text-surface-foreground dark:border-surface-border"
              type="button"
              variant="outline"
            >
              Anuluj
            </Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button
              className="border-danger bg-surface text-danger shadow-none hover:bg-danger/10 hover:text-danger dark:border-danger"
              type="button"
              variant="outline"
            >
              Usuń konto
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
