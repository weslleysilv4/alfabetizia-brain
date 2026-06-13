export type UserRole = 'student' | 'teacher' | 'admin' | 'coordinator';

export interface User {
  id: string;
  name: string;
  email?: string;
  role: UserRole;
  avatar?: string;
  classId?: string;
  schoolId?: string;
}

export interface Student extends User {
  role: 'student';
  classId: string;
  level: 'explorer' | 'junior_reader' | 'master';
  totalStars: number;
  streak: number;
  accuracy: number;
  wordsLearned: number;
}

export interface Word {
  id: string;
  word: string;
  syllables: string;
  theme: string;
  difficulty: 'easy' | 'medium' | 'hard';
  image: string;
  audioUrl?: string;
}

export interface Recording {
  id: string;
  studentId: string;
  wordId: string;
  audioUrl: string;
  transcript: string;
  accuracy: number;
  fluency: number;
  pronunciation: number;
  feedback: string;
  timestamp: Date;
}

export interface Session {
  id: string;
  studentId: string;
  wordIds: string[];
  recordings: Recording[];
  startTime: Date;
  endTime?: Date;
  completed: boolean;
  starsEarned: number;
}

export interface StudentMetrics {
  studentId: string;
  fluency: number;
  pronunciation: number;
  accuracy: number;
  wordsCompleted: number;
  totalSessions: number;
  averageTime: number;
  lastActivity: Date;
  trend: 'up' | 'down' | 'stable';
}

export interface Class {
  id: string;
  name: string;
  schoolId: string;
  teacherId: string;
  studentIds: string[];
  createdAt: Date;
}

export interface School {
  id: string;
  name: string;
  municipality: string;
  coordinatorId: string;
  classIds: string[];
}

export interface Report {
  id: string;
  type: 'student' | 'class' | 'school';
  targetId: string;
  period: { start: Date; end: Date };
  metrics: Record<string, number>;
  generatedAt: Date;
}
