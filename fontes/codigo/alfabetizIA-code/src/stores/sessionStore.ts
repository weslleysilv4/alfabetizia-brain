import { create } from 'zustand';
import { Session, Recording } from '@/types';

interface SessionState {
  currentSession: Session | null;
  currentWordIndex: number;
  startSession: (wordIds: string[], studentId: string) => void;
  endSession: () => void;
  addRecording: (recording: Recording) => void;
  nextWord: () => void;
  previousWord: () => void;
  resetSession: () => void;
}

export const useSessionStore = create<SessionState>((set, get) => ({
  currentSession: null,
  currentWordIndex: 0,
  
  startSession: (wordIds, studentId) => {
    const session: Session = {
      id: `sess_${Date.now()}`,
      studentId,
      wordIds,
      recordings: [],
      startTime: new Date(),
      completed: false,
      starsEarned: 0,
    };
    set({ currentSession: session, currentWordIndex: 0 });
  },
  
  endSession: () => {
    const { currentSession } = get();
    if (currentSession) {
      set({
        currentSession: {
          ...currentSession,
          endTime: new Date(),
          completed: true,
        },
      });
    }
  },
  
  addRecording: (recording) => {
    const { currentSession } = get();
    if (currentSession) {
      set({
        currentSession: {
          ...currentSession,
          recordings: [...currentSession.recordings, recording],
          starsEarned: currentSession.starsEarned + (recording.accuracy >= 80 ? 1 : 0),
        },
      });
    }
  },
  
  nextWord: () => {
    const { currentWordIndex, currentSession } = get();
    if (currentSession && currentWordIndex < currentSession.wordIds.length - 1) {
      set({ currentWordIndex: currentWordIndex + 1 });
    }
  },
  
  previousWord: () => {
    const { currentWordIndex } = get();
    if (currentWordIndex > 0) {
      set({ currentWordIndex: currentWordIndex - 1 });
    }
  },
  
  resetSession: () => {
    set({ currentSession: null, currentWordIndex: 0 });
  },
}));
