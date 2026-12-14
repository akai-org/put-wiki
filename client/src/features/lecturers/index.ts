import ContactCard from './components/ContactCard';
import BaseInfoCard from './components/BaseInfoCard';
import AboutCard from './components/AboutCard';
import ConsultationCard from './components/ConsultationsCard';
import LecturersCoursesCard from './components/LecturersCoursesCard';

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
  lecturerQueries,
  getLecturerInitials,
  sortLecturersByLastName,
  type LecturerCatalogItem,
  type SortableLecturer,
};
