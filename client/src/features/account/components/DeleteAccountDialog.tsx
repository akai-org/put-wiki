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

  const summary = [
    { label: 'Pseudonim', value: nickname },
    { label: 'Opinie', value: opinionsCount ?? '-' },
    { label: 'Głosy', value: votesCount ?? '-' },
  ];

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
        <dl className="text-sm">
          {summary.map(({ label, value }) => (
            <div className="flex gap-4" key={label}>
              <dt className="w-24 text-muted-foreground">{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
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
