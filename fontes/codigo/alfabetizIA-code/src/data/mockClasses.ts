import { Class, School } from '@/types';

export const mockClasses: Class[] = [
  {
    id: 'c1',
    name: '1º Ano A',
    schoolId: 's1',
    teacherId: 't1',
    studentIds: ['st1', 'st2', 'st3', 'st4', 'st5'],
    createdAt: new Date('2025-01-10'),
  },
  {
    id: 'c2',
    name: '1º Ano B',
    schoolId: 's1',
    teacherId: 't1',
    studentIds: [],
    createdAt: new Date('2025-01-10'),
  },
];

export const mockSchools: School[] = [
  {
    id: 's1',
    name: 'Escola Municipal Santos Dumont',
    municipality: 'São Paulo',
    coordinatorId: 'co1',
    classIds: ['c1', 'c2'],
  },
  {
    id: 's2',
    name: 'Escola Estadual Machado de Assis',
    municipality: 'São Paulo',
    coordinatorId: 'co1',
    classIds: [],
  },
];
