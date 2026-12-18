import ContactCard from './components/ContactCard';
import BaseInfoCard from './components/BaseInfoCard';
import AboutCard from './components/AboutCard';
import ConsultationCard from './components/ConsultationsCard';
import LecturersCoursesCard from './components/LecturersCoursesCard';
import { LecturerPortrait, type LecturerPortraitProps } from './components/LecturerPortrait';
import { LecturerCard, type LecturerCardProps } from './components/LecturerCard';
import {
  LecturerCardSkeleton,
  type LecturerCardSkeletonProps,
} from './components/LecturerCardSkeleton';
import { LecturersList, type LecturersListProps } from './components/LecturersList';

import { lecturerQueries } from './api/lecturerQueries';
import type { LecturerCatalogItem } from './types/lecturerCatalog';
import { getLecturerInitials } from './utils/getLecturerInitials';
import { sortLecturersByLastName, type SortableLecturer } from './utils/sortLecturersByLastName';

export {
  ContactCard,
  BaseInfoCard,
  AboutCard,
  ConsultationCard,
  LecturersCoursesCard,
  LecturerPortrait,
  LecturerCard,
  LecturerCardSkeleton,
  LecturersList,
  lecturerQueries,
  getLecturerInitials,
  sortLecturersByLastName,
  type LecturerCatalogItem,
  type LecturerPortraitProps,
  type LecturerCardProps,
  type LecturerCardSkeletonProps,
  type LecturersListProps,
  type SortableLecturer,
};
