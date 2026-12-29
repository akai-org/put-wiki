import { cn, getNicknameInitials } from '@/utils';

interface InitialsAvatarProps {
  nickname: string;
  className?: string;
}

/** Decorative avatar: always show the nickname as text next to it. */
function InitialsAvatar({ nickname, className }: InitialsAvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-7.5 shrink-0 items-center justify-center rounded-full bg-content-accent-soft text-2xs leading-normal font-bold text-content-accent select-none',
        className
      )}
      data-slot="initials-avatar"
    >
      {getNicknameInitials(nickname)}
    </span>
  );
}

export { InitialsAvatar };
