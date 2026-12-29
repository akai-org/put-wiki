import { MessageSquareText } from 'lucide-react';

export function OpinionHintCard() {
  return (
    <section
      aria-labelledby="opinion-hint-heading"
      className="flex flex-col items-start gap-3 rounded-panel border border-content-hint-border bg-content-accent-soft p-5.75"
    >
      <MessageSquareText
        aria-hidden="true"
        className="size-6 text-content-accent"
        strokeWidth={1.7}
      />
      <h2
        className="text-sm leading-normal font-normal text-content-foreground"
        id="opinion-hint-heading"
      >
        Chcesz opisać zajęcia?
      </h2>
      <p className="text-compact leading-normal text-content-muted-foreground">
        Przejdź do konkretnego przedmiotu i wybierz typ zajęć. Dzięki temu Twoja opinia trafi we
        właściwe miejsce.
      </p>
    </section>
  );
}
