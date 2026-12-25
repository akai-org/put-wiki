import ContactCard from './components/profile/ContactCard';
import BaseInfoCard from './components/profile/BaseInfoCard';
import AboutCard from './components/profile/AboutCard';
import ConsultationCard from './components/profile/ConsultationsCard';
import LecturersCoursesCard from './components/profile/LecturersCoursesCard';
import { LecturerPortrait, type LecturerPortraitProps } from './components/LecturerPortrait';
import { LecturerCard, type LecturerCardProps } from './components/catalog/LecturerCard';
import {
  LecturerCardSkeleton,
  type LecturerCardSkeletonProps,
} from './components/catalog/LecturerCardSkeleton';
import { LecturersList, type LecturersListProps } from './components/catalog/LecturersList';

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
