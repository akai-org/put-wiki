import { lecturersHandlers } from './lecturersHandlers';
import { opinionsHandlers } from './opinionsHandlers';
import { coursesHandlers } from './coursesHandlers';
import { degreeCoursesHandlers } from './degreeCoursesHandlers';
import { userPublicProfileHandlers } from './userPublicProfileHandlers';
import { currentUserHandlers } from './currentUserHandlers';

export const handlers = [
  ...currentUserHandlers.devSession,
  ...userPublicProfileHandlers,
  ...lecturersHandlers,
  ...opinionsHandlers,
  ...coursesHandlers,
  ...degreeCoursesHandlers,
];
