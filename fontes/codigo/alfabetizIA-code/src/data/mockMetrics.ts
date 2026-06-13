import { StudentMetrics } from '@/types';

export const mockMetrics: StudentMetrics[] = [
  {
    studentId: 'st1',
    fluency: 87,
    pronunciation: 90,
    accuracy: 85,
    wordsCompleted: 32,
    totalSessions: 12,
    averageTime: 12,
    lastActivity: new Date('2025-10-18T14:30:00'),
    trend: 'up',
  },
  {
    studentId: 'st2',
    fluency: 65,
    pronunciation: 68,
    accuracy: 68,
    wordsCompleted: 18,
    totalSessions: 8,
    averageTime: 15,
    lastActivity: new Date('2025-10-17T09:00:00'),
    trend: 'stable',
  },
  {
    studentId: 'st3',
    fluency: 95,
    pronunciation: 96,
    accuracy: 94,
    wordsCompleted: 67,
    totalSessions: 25,
    averageTime: 10,
    lastActivity: new Date('2025-10-19T11:00:00'),
    trend: 'up',
  },
  {
    studentId: 'st4',
    fluency: 52,
    pronunciation: 55,
    accuracy: 52,
    wordsCompleted: 9,
    totalSessions: 5,
    averageTime: 18,
    lastActivity: new Date('2025-10-16T10:00:00'),
    trend: 'down',
  },
  {
    studentId: 'st5',
    fluency: 88,
    pronunciation: 89,
    accuracy: 88,
    wordsCompleted: 41,
    totalSessions: 15,
    averageTime: 11,
    lastActivity: new Date('2025-10-19T09:30:00'),
    trend: 'up',
  },
];

export const getMetricsByStudentId = (studentId: string): StudentMetrics | undefined => {
  return mockMetrics.find(m => m.studentId === studentId);
};
