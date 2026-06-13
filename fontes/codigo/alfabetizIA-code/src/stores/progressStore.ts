import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: Date;
}

interface ProgressState {
  badges: Badge[];
  completedWords: string[];
  unlockBadge: (badgeId: string) => void;
  markWordCompleted: (wordId: string) => void;
  isWordCompleted: (wordId: string) => boolean;
}

const initialBadges: Badge[] = [
  {
    id: 'first_word',
    name: 'Primeira Palavra',
    icon: '🌟',
    description: 'Completou sua primeira palavra',
    unlocked: false,
  },
  {
    id: 'ten_words',
    name: 'Explorador',
    icon: '🏅',
    description: 'Completou 10 palavras',
    unlocked: false,
  },
  {
    id: 'perfect_score',
    name: 'Perfeito',
    icon: '💯',
    description: 'Acertou uma palavra com 100%',
    unlocked: false,
  },
  {
    id: 'week_streak',
    name: 'Dedicado',
    icon: '🔥',
    description: 'Praticou 7 dias seguidos',
    unlocked: false,
  },
];

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      badges: initialBadges,
      completedWords: [],
      
      unlockBadge: (badgeId) =>
        set((state) => ({
          badges: state.badges.map((badge) =>
            badge.id === badgeId
              ? { ...badge, unlocked: true, unlockedAt: new Date() }
              : badge
          ),
        })),
      
      markWordCompleted: (wordId) => {
        const { completedWords } = get();
        if (!completedWords.includes(wordId)) {
          set({ completedWords: [...completedWords, wordId] });
        }
      },
      
      isWordCompleted: (wordId) => {
        return get().completedWords.includes(wordId);
      },
    }),
    {
      name: 'progress-storage',
    }
  )
);
