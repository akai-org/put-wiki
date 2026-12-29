import { useState } from 'react';
import { cn } from '@/utils';
import { getLecturerInitials } from '../utils/getLecturerInitials';

export interface LecturerPortraitProps {
  name: string;
  photoUrl?: string | null;
  shape?: 'square' | 'circle';
  /** Pass an empty string when the name is already written next to the portrait. */
  alt?: string;
  className?: string;
  initialsClassName?: string;
}

export function LecturerPortrait({
  name,
  photoUrl,
  shape = 'square',
  alt = name,
  className,
  initialsClassName,
}: LecturerPortraitProps) {
  const [failedPhotoUrl, setFailedPhotoUrl] = useState<string | null>(null);
  const trimmedPhotoUrl = photoUrl?.trim() ?? '';
  const showImage = Boolean(trimmedPhotoUrl) && failedPhotoUrl !== trimmedPhotoUrl;
  const initials = getLecturerInitials(name);

  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center overflow-hidden bg-tag text-tag-foreground',
        shape === 'circle' ? 'rounded-full' : 'rounded-xl',
        className
      )}
    >
      {showImage ? (
        <img
          alt={alt}
          className="size-full object-cover"
          onError={() => setFailedPhotoUrl(trimmedPhotoUrl)}
          src={trimmedPhotoUrl}
        />
      ) : (
        <span
          aria-hidden="true"
          className={cn('font-normal tracking-tight select-none', initialsClassName)}
        >
          {initials}
        </span>
      )}
    </div>
  );
}
