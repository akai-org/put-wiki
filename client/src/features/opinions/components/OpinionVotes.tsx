import { ThumbsDown, ThumbsUp, type LucideIcon } from 'lucide-react';
import { cn } from '@/utils';
import type { OpinionVote, StudentOpinion } from '../schemas/studentOpinionSchema';

interface OpinionVotesProps {
  votes: StudentOpinion['votes'];
  onVote: (vote: OpinionVote | null) => void;
}

interface VoteButtonProps {
  count: number;
  icon: LucideIcon;
  isPressed: boolean;
  label: string;
  onClick: () => void;
}

function VoteButton({ count, icon: Icon, isPressed, label, onClick }: VoteButtonProps) {
  return (
    <button
      aria-label={`${label}: ${count}`}
      aria-pressed={isPressed}
      className={cn(
        'relative flex cursor-pointer items-start gap-1.75 rounded-xs text-xs leading-normal transition-colors after:absolute after:-inset-2 hover:text-content-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        isPressed ? 'font-semibold text-content-accent' : 'text-content-muted-foreground'
      )}
      onClick={onClick}
      type="button"
    >
      <Icon
        aria-hidden="true"
        className={cn('size-4', isPressed ? 'fill-content-accent-soft' : 'fill-none')}
        strokeWidth={1.7}
      />
      {count}
    </button>
  );
}

export function OpinionVotes({ votes, onVote }: OpinionVotesProps) {
  const { helpful, unhelpful, own } = votes;

  function toggleVote(vote: OpinionVote) {
    onVote(own === vote ? null : vote);
  }

  return (
    <div aria-label="Czy opinia jest pomocna?" className="flex items-start gap-4.5" role="group">
      <VoteButton
        count={helpful}
        icon={ThumbsUp}
        isPressed={own === 'helpful'}
        label="Pomocna"
        onClick={() => toggleVote('helpful')}
      />
      <VoteButton
        count={unhelpful}
        icon={ThumbsDown}
        isPressed={own === 'unhelpful'}
        label="Niepomocna"
        onClick={() => toggleVote('unhelpful')}
      />
    </div>
  );
}
