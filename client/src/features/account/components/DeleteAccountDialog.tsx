import { useId, useState } from 'react';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/AlertDialog';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface DeleteAccountDialogProps {
  nickname: string;
  opinionsCount: number | null; // null until counts are loaded
  votesCount: number | null;
  isDeleting: boolean;
  onConfirm: () => void;
}

export default function DeleteAccountDialog({
  nickname,
  opinionsCount,
  votesCount,
  isDeleting,
  onConfirm,
}: DeleteAccountDialogProps) {
  const inputId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [typedNickname, setTypedNickname] = useState('');

  const isConfirmed = typedNickname === nickname;

  function handleOpenChange(open: boolean) {
    setIsOpen(open);
    if (!open) setTypedNickname('');
  }

  return (
    <AlertDialog onOpenChange={handleOpenChange} open={isOpen}>
      <AlertDialogTrigger asChild>
        <Button
          className="h-10.75 border-destructive px-6 hover:border-destructive"
          type="button"
          variant="outline"
        >
          Usuń konto
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Usunąć konto na stałe?</AlertDialogTitle>
          <AlertDialogDescription>
            To działanie jest nieodwracalne. Oto dane, które powiązane są z Twoim kontem:
          </AlertDialogDescription>
        </AlertDialogHeader>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">
          <dt className="text-muted-foreground">Pseudonim</dt>
          <dd className="font-semibold">{nickname}</dd>
          <dt className="text-muted-foreground">Opinie</dt>
          <dd className="font-semibold">{opinionsCount ?? '-'}</dd>
          <dt className="text-muted-foreground">Głosy</dt>
          <dd className="font-semibold">{votesCount ?? '-'}</dd>
        </dl>
        <div className="flex flex-col gap-2">
          <label className="text-sm" htmlFor={inputId}>
            Aby potwierdzić, wpisz swój pseudonim: <strong>{nickname}</strong>
          </label>
          <Input
            autoComplete="off"
            id={inputId}
            onChange={(event) => setTypedNickname(event.target.value)}
            value={typedNickname}
          />
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button type="button" variant="outline">
              Anuluj
            </Button>
          </AlertDialogCancel>
          <Button
            disabled={!isConfirmed || isDeleting}
            onClick={onConfirm}
            type="button"
            variant="destructive"
          >
            {isDeleting ? 'Usuwanie...' : 'Usuń konto'}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
