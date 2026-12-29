import { LecturerContactCard } from './components/profile/LecturerContactCard';
import { LecturerCoursesSection } from './components/profile/LecturerCoursesSection';
import { LecturerHeaderCard } from './components/profile/LecturerHeaderCard';
import { OpinionHintCard } from './components/profile/OpinionHintCard';
import { LecturerPortrait, type LecturerPortraitProps } from './components/LecturerPortrait';
import { LecturerCard, type LecturerCardProps } from './components/catalog/LecturerCard';
import {
  LecturerCardSkeleton,
  type LecturerCardSkeletonProps,
} from './components/catalog/LecturerCardSkeleton';
import { LecturersList, type LecturersListProps } from './components/catalog/LecturersList';

import { lecturerQueries } from './api/lecturerQueries';
import type { LecturerCatalogItem } from './types/lecturerCatalog';
import { getLecturerFullName } from './utils/getLecturerFullName';
import { getLecturerInitials } from './utils/getLecturerInitials';
import { sortLecturersByLastName, type SortableLecturer } from './utils/sortLecturersByLastName';

export {
  LecturerContactCard,
  LecturerCoursesSection,
  LecturerHeaderCard,
  OpinionHintCard,
  LecturerPortrait,
  LecturerCard,
  LecturerCardSkeleton,
  LecturersList,
  lecturerQueries,
  getLecturerFullName,
  getLecturerInitials,
  sortLecturersByLastName,
  type LecturerCatalogItem,
  type LecturerPortraitProps,
  type LecturerCardProps,
  type LecturerCardSkeletonProps,
  type LecturersListProps,
  type SortableLecturer,
};
