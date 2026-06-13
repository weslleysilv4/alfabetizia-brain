import { useState, useCallback, useRef, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';

interface TTSQueueItem {
  text: string;
  onStart?: () => void;
  onEnd?: () => void;
}

export const useTTS = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const queueRef = useRef<TTSQueueItem[]>([]);
  const cacheRef = useRef<Map<string, string>>(new Map());
  const elevenLabsFailedRef = useRef(false);

  useEffect(() => {
    if (elevenLabsFailedRef.current) {
      toast({
        title: "⚠️ Usando voz do navegador",
        description: "ElevenLabs não disponível. Para voz do Dino, use uma conta paga.",
        duration: 5000,
      });
      elevenLabsFailedRef.current = false;
    }
  }, []);

  const getCachedAudio = useCallback((text: string): string | null => {
    const cached = cacheRef.current.get(text);
    if (cached) return cached;
    
    const stored = localStorage.getItem(`tts_cache_${text}`);
    if (stored) {
      cacheRef.current.set(text, stored);
      return stored;
    }
    return null;
  }, []);

  const setCachedAudio = useCallback((text: string, audioUrl: string) => {
    cacheRef.current.set(text, audioUrl);
    try {
      localStorage.setItem(`tts_cache_${text}`, audioUrl);
    } catch (e) {
      console.warn('Cache storage full, clearing old entries');
      const keys = Object.keys(localStorage).filter(k => k.startsWith('tts_cache_'));
      if (keys.length > 0) {
        localStorage.removeItem(keys[0]);
        localStorage.setItem(`tts_cache_${text}`, audioUrl);
      }
    }
  }, []);

  const playAudio = useCallback(async (audioUrl: string, onEnd?: () => void) => {
    return new Promise<void>((resolve) => {
      // Check if it's a silent placeholder (Web Speech API result)
      if (audioUrl.includes('UklGRiQAAABXQVZF')) {
        // Already played by Web Speech API
        setIsPlaying(false);
        onEnd?.();
        resolve();
        return;
      }

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }

      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      
      audio.onended = () => {
        setIsPlaying(false);
        audioRef.current = null;
        onEnd?.();
        resolve();
      };

      audio.onerror = () => {
        setIsPlaying(false);
        audioRef.current = null;
        resolve();
      };

      audio.play().catch(() => {
        setIsPlaying(false);
        audioRef.current = null;
        resolve();
      });
      
      setIsPlaying(true);
    });
  }, []);

  const generateSpeech = useCallback(async (text: string): Promise<string> => {
    try {
      // Try ElevenLabs first
      const { data, error } = await supabase.functions.invoke('text-to-speech', {
        body: { text }
      });

      if (error) throw error;
      
      if (data?.audioContent) {
        const audioUrl = `data:audio/mpeg;base64,${data.audioContent}`;
        setCachedAudio(text, audioUrl);
        return audioUrl;
      }
      
      throw new Error('No audio content received');
    } catch (error) {
      if (!elevenLabsFailedRef.current) {
        elevenLabsFailedRef.current = true;
        toast({
          title: "🦖 Usando voz do navegador",
          description: "A conta ElevenLabs free tier está bloqueada. Para a voz do Dino, é necessária uma conta paga.",
          duration: 6000,
        });
      }
      
      // Fallback to Web Speech API
      return new Promise((resolve, reject) => {
        if (!('speechSynthesis' in window)) {
          reject(new Error('Speech synthesis not supported'));
          return;
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'pt-BR';
        utterance.rate = 0.85;
        utterance.pitch = 1.2;
        
        const voices = speechSynthesis.getVoices();
        const portugueseVoice = voices.find(v => v.lang.startsWith('pt-BR')) || voices[0];
        if (portugueseVoice) {
          utterance.voice = portugueseVoice;
        }

        utterance.onend = () => {
          const silentAudio = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
          setCachedAudio(text, silentAudio);
          resolve(silentAudio);
        };

        utterance.onerror = (error) => {
          reject(error);
        };

        speechSynthesis.speak(utterance);
      });
    }
  }, [setCachedAudio]);

  const processQueue = useCallback(async () => {
    if (queueRef.current.length === 0) {
      setIsLoading(false);
      return;
    }

    const item = queueRef.current.shift()!;
    item.onStart?.();

    try {
      let audioUrl = getCachedAudio(item.text);
      
      if (!audioUrl) {
        setIsLoading(true);
        audioUrl = await generateSpeech(item.text);
        setIsLoading(false);
      }

      await playAudio(audioUrl, item.onEnd);
      processQueue();
    } catch (error) {
      console.error('TTS Error:', error);
      setIsLoading(false);
      item.onEnd?.();
      processQueue();
    }
  }, [getCachedAudio, generateSpeech, playAudio]);

  const speak = useCallback((text: string, onStart?: () => void, onEnd?: () => void) => {
    queueRef.current.push({ text, onStart, onEnd });
    if (!isPlaying && !isLoading) {
      processQueue();
    }
  }, [isPlaying, isLoading, processQueue]);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    // Stop Web Speech API if it's speaking
    if ('speechSynthesis' in window && speechSynthesis.speaking) {
      speechSynthesis.cancel();
    }
    queueRef.current = [];
    setIsPlaying(false);
    setIsLoading(false);
  }, []);

  return {
    speak,
    stop,
    isPlaying,
    isLoading,
  };
};
