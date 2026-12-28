import { Card } from '@/components/ui/Card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export interface OpinionCardProps {
  id: string;
  createdAt: string;
  body: string;
  authorInfo: {
    nickname: string;
    publicProfileSlug: string;
    avatarUrl?: string;
  };
  reactions: {
    upvotesCount: number;
    downvotesCount: number;
    userVote: 'upvote' | 'downvote' | 'none';
  };
  canBeDeleted: boolean;
  onDeleted?: (id: string) => void;
  onReported?: (id: string) => void;
  onDownvoted?: (id: string) => void;
  onUpvoted?: (id: string) => void;
}

function OpinionAuthor({
  authorInfo,
  createdAt,
}: Pick<OpinionCardProps, 'authorInfo' | 'createdAt'>) {
  return (
    <div className="mb-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <Avatar className="size-7 rounded-full">
          <AvatarImage alt={authorInfo.nickname} src={authorInfo.avatarUrl} />
          <AvatarFallback className="bg-input/30 font-bold text-input/90">
            {authorInfo.nickname.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <span className="font-semibold">{authorInfo.nickname}</span>
      </div>
      <div className="text-sm tracking-wide text-background/70">
        {new Date(createdAt).toLocaleDateString()}
      </div>
    </div>
  );
}

function OpinionActions({
  reactions,
  id,
  canBeDeleted,
  onDeleted,
  onUpvoted,
  onDownvoted,
  onReported,
}: Pick<
  OpinionCardProps,
  'reactions' | 'onUpvoted' | 'onDownvoted' | 'onReported' | 'id' | 'canBeDeleted' | 'onDeleted'
>) {
  return (
    <div className="flex justify-between">
      <div className="flex justify-end gap-2 text-background/70">
        <button
          className="flex items-center gap-2"
          onClick={() => {
            onUpvoted?.(id);
          }}
          type="button"
        >
          <ThumbsUp
            className="size-5 hover:text-background/30"
            fill={reactions.userVote === 'upvote' ? 'currentColor' : 'none'}
          />
          {reactions.upvotesCount}
        </button>
        <button
          className="flex items-center gap-2"
          onClick={() => {
            onDownvoted?.(id);
          }}
          type="button"
        >
          <ThumbsDown
            className="size-5 hover:text-background/30"
            fill={reactions.userVote === 'downvote' ? 'currentColor' : 'none'}
          />
          {reactions.downvotesCount}
        </button>
      </div>
      <div className="flex text-xs text-background/70">
        {canBeDeleted ? (
          <Button
            className="text-xs text-destructive"
            onClick={() => {
              onDeleted?.(id);
            }}
            variant="ghost"
          >
            Usuń opinię
          </Button>
        ) : null}
        <Button
          className="text-xs"
          onClick={() => {
            onReported?.(id);
          }}
          variant="ghost"
        >
          Zgłoś
        </Button>
      </div>
    </div>
  );
}
export function OpinionCard({
  id,
  reactions,
  createdAt,
  body,
  authorInfo,
  canBeDeleted,
  onDeleted,
  onReported,
  onDownvoted,
  onUpvoted,
}: OpinionCardProps) {
  return (
    <Card className="flex max-w-xl flex-col gap-3 rounded-lg bg-foreground p-3 text-xs text-popover shadow-none sm:p-4 sm:text-sm">
      <div className="flex flex-col">
        <OpinionAuthor authorInfo={authorInfo} createdAt={createdAt} />
        <p className="text-sm font-medium text-background/80">
          Laboratoria · dr inż. Lena Wolska · 2024/25
        </p>
      </div>
      <p>{body}</p>
      <OpinionActions
        canBeDeleted={canBeDeleted}
        id={id}
        onDeleted={onDeleted}
        onDownvoted={onDownvoted}
        onReported={onReported}
        onUpvoted={onUpvoted}
        reactions={reactions}
      />
    </Card>
  );
}
