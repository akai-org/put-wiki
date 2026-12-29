import TableOfOpinions from './TableOfOpinions';
import { OpinionSchema } from './opinionSchema';
import { opinionQueries } from './api/opinionQueries';
import { LecturerOpinions, type LecturerOpinionsProps } from './components/LecturerOpinions';
import { OpinionCard, type OpinionCardProps } from './components/OpinionCard';
import { OpinionFiltersBar, type OpinionFiltersBarProps } from './components/OpinionFiltersBar';
import { OpinionGroup, type OpinionGroupProps } from './components/OpinionGroup';
import {
  DEFAULT_OPINION_FILTERS,
  opinionFiltersSchema,
  type OpinionFilters,
} from './schemas/opinionFiltersSchema';
import type {
  GroupedOpinions,
  OpinionGroupData,
  OpinionVote,
  StudentOpinion,
} from './schemas/studentOpinionSchema';

export {
  TableOfOpinions,
  OpinionSchema,
  LecturerOpinions,
  OpinionCard,
  OpinionFiltersBar,
  OpinionGroup,
  opinionQueries,
  opinionFiltersSchema,
  DEFAULT_OPINION_FILTERS,
  type LecturerOpinionsProps,
  type OpinionCardProps,
  type OpinionFiltersBarProps,
  type OpinionGroupProps,
  type OpinionFilters,
  type GroupedOpinions,
  type OpinionGroupData,
  type OpinionVote,
  type StudentOpinion,
};
