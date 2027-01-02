import { lecturersHandlers } from './lecturersHandlers';
import { coursesHandlers } from './coursesHandlers';
import { degreeCoursesHandlers } from './degreeCoursesHandlers';
import { homepageHandlers } from './homepageHandlers';
import { userPublicProfileHandlers } from './userPublicProfileHandlers';
import { currentUserHandlers } from './currentUserHandlers';

export const handlers = [
  ...currentUserHandlers.devSession,
  ...userPublicProfileHandlers,
  ...homepageHandlers,
  ...lecturersHandlers,
  ...coursesHandlers,
  ...degreeCoursesHandlers,
];
