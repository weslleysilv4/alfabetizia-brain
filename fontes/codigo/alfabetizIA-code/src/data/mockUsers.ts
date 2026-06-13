import { User, Student } from '@/types';

export const mockStudents: Student[] = [
  {
    id: 'st1',
    name: 'Ana Silva',
    role: 'student',
    classId: 'c1',
    level: 'junior_reader',
    totalStars: 45,
    streak: 7,
    accuracy: 85,
    wordsLearned: 32,
    avatar: '/placeholder.svg',
  },
  {
    id: 'st2',
    name: 'Bruno Santos',
    role: 'student',
    classId: 'c1',
    level: 'explorer',
    totalStars: 23,
    streak: 3,
    accuracy: 68,
    wordsLearned: 18,
    avatar: '/placeholder.svg',
  },
  {
    id: 'st3',
    name: 'Carla Oliveira',
    role: 'student',
    classId: 'c1',
    level: 'master',
    totalStars: 89,
    streak: 15,
    accuracy: 94,
    wordsLearned: 67,
    avatar: '/placeholder.svg',
  },
  {
    id: 'st4',
    name: 'Daniel Costa',
    role: 'student',
    classId: 'c1',
    level: 'explorer',
    totalStars: 12,
    streak: 2,
    accuracy: 52,
    wordsLearned: 9,
    avatar: '/placeholder.svg',
  },
  {
    id: 'st5',
    name: 'Eduarda Lima',
    role: 'student',
    classId: 'c1',
    level: 'junior_reader',
    totalStars: 56,
    streak: 9,
    accuracy: 88,
    wordsLearned: 41,
    avatar: '/placeholder.svg',
  },
];

export const mockTeachers: User[] = [
  {
    id: 't1',
    name: 'Prof. Maria João',
    email: 'maria@escola.com',
    role: 'teacher',
    avatar: '/placeholder.svg',
  },
];

export const mockAdmins: User[] = [
  {
    id: 'a1',
    name: 'João Diretor',
    email: 'diretor@escola.com',
    role: 'admin',
    schoolId: 's1',
    avatar: '/placeholder.svg',
  },
];

export const mockCoordinators: User[] = [
  {
    id: 'co1',
    name: 'Helena Coordenadora',
    email: 'helena@secretaria.gov',
    role: 'coordinator',
    avatar: '/placeholder.svg',
  },
];
