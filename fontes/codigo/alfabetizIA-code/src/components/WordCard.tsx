import { Volume2, Mic } from "lucide-react";
import { Card } from "@/components/ui/card";
import { VoiceButton } from "@/components/student/VoiceButton";

interface WordCardProps {
  word: string;
  image: string;
  syllables?: string;
  onListen: () => void;
  onRecord: () => void;
  isRecording?: boolean;
}

export const WordCard = ({
  word,
  image,
  syllables,
  onListen,
  onRecord,
  isRecording = false,
}: WordCardProps) => {
  return (
    <Card className="p-8 text-center space-y-6 shadow-[var(--shadow-card)] border-2 border-border">
      <div className="w-48 h-48 mx-auto bounce-in">
        <img
          src={image}
          alt={word}
          className="w-full h-full object-contain drop-shadow-lg"
        />
      </div>

      <div className="space-y-2">
        <h2 className="text-5xl font-bold text-foreground tracking-wide">{word}</h2>
        {syllables && (
          <p className="text-2xl text-muted-foreground font-medium">{syllables}</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
        <VoiceButton
          icon={Volume2}
          narration="Clique para ouvir como se fala a palavra"
          onClick={onListen}
          size="xl"
        >
          <span className="text-lg font-semibold">Ouvir o Dino</span>
        </VoiceButton>

        <VoiceButton
          icon={Mic}
          narration="Clique para gravar sua voz"
          onClick={onRecord}
          variant={isRecording ? "destructive" : "secondary"}
          size="xl"
          className={isRecording ? "animate-pulse" : ""}
        >
          <span className="text-lg font-semibold">
            {isRecording ? "Gravando..." : "Falar Agora"}
          </span>
        </VoiceButton>
      </div>
    </Card>
  );
};
