import { lecturersHandlers } from './lecturersHandlers';
import { coursesHandlers } from './coursesHandlers';
import { degreeCoursesHandlers } from './degreeCoursesHandlers';
import { userPublicProfileHandlers } from './userPublicProfileHandlers';
import { currentUserHandlers } from './currentUserHandlers';

export const handlers = [
  ...currentUserHandlers.devSession,
  ...currentUserHandlers.updateNickname,
  ...userPublicProfileHandlers,
  ...lecturersHandlers,
  ...coursesHandlers,
  ...degreeCoursesHandlers,
];
