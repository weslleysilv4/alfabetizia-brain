import { createContext, useContext, ReactNode, useState } from 'react';
import { useTTS } from '@/hooks/useTTS';

interface NarrationContextType {
  speak: (text: string, onStart?: () => void, onEnd?: () => void) => void;
  stop: () => void;
  isPlaying: boolean;
  isLoading: boolean;
  lastNarration: string | null;
  repeatLast: () => void;
}

const NarrationContext = createContext<NarrationContextType | null>(null);

export const NarrationProvider = ({ children }: { children: ReactNode }) => {
  const { speak: ttsSpeak, stop, isPlaying, isLoading } = useTTS();
  const [lastNarration, setLastNarration] = useState<string | null>(null);

  const speak = (text: string, onStart?: () => void, onEnd?: () => void) => {
    setLastNarration(text);
    ttsSpeak(text, onStart, onEnd);
  };

  const repeatLast = () => {
    if (lastNarration) {
      ttsSpeak(lastNarration);
    }
  };

  return (
    <NarrationContext.Provider value={{ speak, stop, isPlaying, isLoading, lastNarration, repeatLast }}>
      {children}
    </NarrationContext.Provider>
  );
};

export const useNarration = () => {
  const context = useContext(NarrationContext);
  if (!context) {
    throw new Error('useNarration must be used within NarrationProvider');
  }
  return context;
};
