import { Session } from '@/types';

export const mockSessions: Session[] = [
  {
    id: 'sess1',
    studentId: 'st1',
    wordIds: ['1', '2', '3', '4', '5'],
    recordings: [],
    startTime: new Date('2025-10-15T10:00:00'),
    endTime: new Date('2025-10-15T10:15:00'),
    completed: true,
    starsEarned: 4,
  },
  {
    id: 'sess2',
    studentId: 'st1',
    wordIds: ['6', '7', '8', '9', '10'],
    recordings: [],
    startTime: new Date('2025-10-16T14:30:00'),
    endTime: new Date('2025-10-16T14:42:00'),
    completed: true,
    starsEarned: 5,
  },
  {
    id: 'sess3',
    studentId: 'st2',
    wordIds: ['1', '2', '3'],
    recordings: [],
    startTime: new Date('2025-10-17T09:00:00'),
    completed: false,
    starsEarned: 0,
  },
];
