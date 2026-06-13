import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Student } from '@/types';

interface StudentState {
  currentStudent: Student | null;
  setCurrentStudent: (student: Student | null) => void;
  updateProgress: (stars: number, wordsLearned: number) => void;
}

export const useStudentStore = create<StudentState>()(
  persist(
    (set) => ({
      currentStudent: null,
      setCurrentStudent: (student) => set({ currentStudent: student }),
      updateProgress: (stars, wordsLearned) =>
        set((state) => {
          if (!state.currentStudent) return state;
          return {
            currentStudent: {
              ...state.currentStudent,
              totalStars: state.currentStudent.totalStars + stars,
              wordsLearned: state.currentStudent.wordsLearned + wordsLearned,
            },
          };
        }),
    }),
    {
      name: 'student-storage',
    }
  )
);
