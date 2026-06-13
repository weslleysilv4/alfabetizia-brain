import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNarration } from "@/contexts/NarrationContext";

export const NarrationControl = () => {
  const { repeatLast, isPlaying, stop } = useNarration();

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col gap-2">
      <Button
        size="lg"
        onClick={isPlaying ? stop : repeatLast}
        className={`w-16 h-16 rounded-full shadow-[var(--shadow-soft)] ${
          isPlaying ? "animate-pulse bg-destructive hover:bg-destructive/90" : "bg-primary hover:bg-primary/90"
        }`}
        aria-label={isPlaying ? "Parar narração" : "Repetir última narração"}
      >
        {isPlaying ? <VolumeX className="w-8 h-8" /> : <Volume2 className="w-8 h-8" />}
      </Button>
    </div>
  );
};
