import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DinoCharacter } from "@/components/DinoCharacter";
import { WordCard } from "@/components/WordCard";
import { VisualNav } from "@/components/student/VisualNav";
import { NarrationControl } from "@/components/NarrationControl";
import { VoiceButton } from "@/components/student/VoiceButton";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useNarration } from "@/contexts/NarrationContext";
import { Progress } from "@/components/ui/progress";
import wordApple from "@/assets/word-apple.png";
import wordCat from "@/assets/word-cat.png";

export default function WordPractice() {
  const { theme } = useParams();
  const navigate = useNavigate();
  const { speak } = useNarration();
  const [isRecording, setIsRecording] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [dinoState, setDinoState] = useState<"idle" | "talking" | "happy">("idle");
  const [currentIndex, setCurrentIndex] = useState(0);

  const words = [
    {
      id: 1,
      word: "MAÇÃ",
      syllables: "MA-ÇÃ",
      image: wordApple,
      theme: "frutas",
    },
    {
      id: 2,
      word: "GATO",
      syllables: "GA-TO",
      image: wordCat,
      theme: "animais",
    },
  ];

  const currentWord = words.find((w) => w.theme === theme) || words[0];
  const totalWords = 8;

  useEffect(() => {
    speak(
      `Vamos aprender a palavra ${currentWord.word}`,
      () => setDinoState("talking"),
      () => setDinoState("idle")
    );
  }, [currentWord, speak]);

  const handleListen = () => {
    speak(
      currentWord.word,
      () => setDinoState("talking"),
      () => setDinoState("idle")
    );
  };

  const handleRecord = () => {
    if (!isRecording) {
      speak("Agora é sua vez! Fale bem devagarzinho");
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        setShowFeedback(true);
        setDinoState("happy");
        speak("Uau! Você acertou! Ganhou mais uma estrela!");
      }, 3000);
    }
  };

  const handleNext = () => {
    setShowFeedback(false);
    setDinoState("idle");
    setCurrentIndex((prev) => Math.min(prev + 1, totalWords - 1));
  };

  const progressPercent = ((currentIndex + 1) / totalWords) * 100;

  return (
    <div className="min-h-screen bg-background p-4 pb-32">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center gap-4">
          <VoiceButton
            icon={ArrowLeft}
            narration="Voltar para atividades"
            onClick={() => navigate("/atividades")}
            variant="secondary"
            size="default"
          />
          <div className="flex-1">
            <Progress value={progressPercent} className="h-4" />
            <div className="flex justify-center gap-2 mt-2">
              {Array.from({ length: totalWords }).map((_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full transition-all ${
                    i <= currentIndex ? "bg-primary scale-110" : "bg-muted"
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="w-16" />
        </div>

        {!showFeedback ? (
          <>
            <div className="flex justify-center">
              <DinoCharacter className="w-32 h-32" state={dinoState} />
            </div>

            <WordCard
              word={currentWord.word}
              syllables={currentWord.syllables}
              image={currentWord.image}
              onListen={handleListen}
              onRecord={handleRecord}
              isRecording={isRecording}
            />
          </>
        ) : (
          <div className="text-center space-y-8 animate-fade-in">
            <DinoCharacter className="w-48 h-48 mx-auto" state="happy" />
            
            <div className="text-9xl animate-bounce-in">⭐</div>

            <VoiceButton
              icon={ArrowRight}
              narration="Próxima palavra"
              onClick={handleNext}
              variant="default"
              className="w-32 h-32 mx-auto"
            />
          </div>
        )}
      </div>

      <VisualNav />
      <NarrationControl />
    </div>
  );
}
