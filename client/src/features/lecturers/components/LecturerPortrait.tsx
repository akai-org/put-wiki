import { useState } from 'react';
import { cn } from '@/utils';
import { getLecturerInitials } from '../utils/getLecturerInitials';

export interface LecturerPortraitProps {
  name: string;
  photoUrl?: string | null;
  shape?: 'square' | 'circle';
  className?: string;
}

export function LecturerPortrait({
  name,
  photoUrl,
  shape = 'square',
  className,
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
          alt={name}
          className="size-full object-cover"
          onError={() => setFailedPhotoUrl(trimmedPhotoUrl)}
          src={trimmedPhotoUrl}
        />
      ) : (
        <span aria-hidden="true" className="font-normal tracking-tight select-none">
          {initials}
        </span>
      )}
    </div>
  );
}
