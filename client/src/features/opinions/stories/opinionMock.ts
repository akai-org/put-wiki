import type { StudentOpinion } from '../schemas/studentOpinionSchema';

export const opinionMock: StudentOpinion = {
  id: 'opinion-1',
  authorNickname: 'kawa_i_kod',
  createdAt: '2025-01-28',
  content:
    'Zadania są wymagające, ale dobrze przygotowują do kolokwium. Warto przychodzić na laboratoria z przejrzanym materiałem z wykładu.',
  courseSlug: 'algorytmy-i-struktury-danych',
  classType: 'laboratorium',
  lecturerName: 'prof. dr hab. inż. Jan Kowalski',
  academicYear: '2024/25',
  votes: { helpful: 12, unhelpful: 2, own: null },
  isOwn: false,
};
