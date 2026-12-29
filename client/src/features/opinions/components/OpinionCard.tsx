import { InitialsAvatar } from '@/components/ui/InitialsAvatar';
import { CLASS_TYPE_LABELS } from '@/schemas/classType';
import { formatDatePl } from '@/utils';
import { useOpinionActions } from '../api/useOpinionActions';
import type { OpinionVote, StudentOpinion } from '../schemas/studentOpinionSchema';
import { DeleteOpinionButton } from './DeleteOpinionButton';
import { OpinionVotes } from './OpinionVotes';

export interface OpinionCardProps {
  opinion: StudentOpinion;
}

/** Vote counts as they will look once the pending vote is saved. */
function applyVote(votes: StudentOpinion['votes'], vote: OpinionVote | null) {
  const countFor = (kind: OpinionVote) =>
    votes[kind] - (votes.own === kind ? 1 : 0) + (vote === kind ? 1 : 0);

  return { helpful: countFor('helpful'), unhelpful: countFor('unhelpful'), own: vote };
}

export function OpinionCard({ opinion }: OpinionCardProps) {
  const { id, authorNickname, createdAt, content, classType, lecturerName, academicYear } = opinion;
  const { voteMutation, reportMutation, deleteMutation } = useOpinionActions(id);
  const votes =
    voteMutation.isPending && voteMutation.variables !== undefined
      ? applyVote(opinion.votes, voteMutation.variables)
      : opinion.votes;

  function handleVote(vote: OpinionVote | null) {
    if (!voteMutation.isPending) {
      voteMutation.mutate(vote);
    }
  }

  return (
    <article
      aria-label={`Opinia użytkownika ${authorNickname}`}
      className="flex flex-col gap-3.5 rounded-panel border border-content-border bg-surface p-5.75 leading-normal"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <InitialsAvatar nickname={authorNickname} />
          <span className="min-w-0 text-sm leading-normal wrap-break-word text-content-foreground">
            {authorNickname}
          </span>
        </div>
        <time className="text-xs leading-normal text-content-muted-foreground" dateTime={createdAt}>
          {formatDatePl(createdAt)}
        </time>
      </div>

      <p className="text-xs leading-normal font-medium text-content-accent">
        {[CLASS_TYPE_LABELS[classType], lecturerName, academicYear].join(' · ')}
      </p>
      <p className="text-sm leading-normal wrap-break-word whitespace-pre-line text-content-foreground">
        {content}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
        <OpinionVotes onVote={handleVote} votes={votes} />
        <div className="flex items-start gap-5">
          {opinion.isOwn ? (
            <DeleteOpinionButton
              isDeleting={deleteMutation.isPending}
              onConfirm={() => deleteMutation.mutate()}
            />
          ) : null}
          <button
            className="relative cursor-pointer rounded-xs text-xs leading-normal text-content-muted-foreground after:absolute after:-inset-2 hover:text-content-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default disabled:no-underline"
            disabled={reportMutation.isPending || reportMutation.isSuccess}
            onClick={() => reportMutation.mutate()}
            type="button"
          >
            {reportMutation.isSuccess ? 'Zgłoszono' : 'Zgłoś'}
          </button>
        </div>
      </div>
    </article>
  );
}
