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
        <Button size="lg" type="button" variant="destructive">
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
            <Button type="button" variant="surface">
              Anuluj
            </Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button type="button" variant="destructive">
              Usuń konto
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
