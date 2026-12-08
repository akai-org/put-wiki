import { http, HttpResponse } from 'msw';
import { lecturersHandlers } from './lecturersHandlers';
import { coursesHandlers } from './coursesHandlers';
import { degreeCoursesHandlers } from './degreeCoursesHandlers';
import { userPublicProfileHandlers } from './userPublicProfileHandlers';
import { currentUserHandlers } from './currentUserHandlers';

export const handlers = [
  http.get('https://api.example.com/user-test', () => {
    return HttpResponse.json({
      id: 'abc-123',
      firstName: 'John',
      lastName: 'Maverick',
    });
  }),

  ...currentUserHandlers.devSession,
  ...userPublicProfileHandlers,
  ...lecturersHandlers,
  ...coursesHandlers,
  ...degreeCoursesHandlers,
];
