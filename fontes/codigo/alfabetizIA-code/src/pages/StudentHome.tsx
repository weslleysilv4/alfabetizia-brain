import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { ProgressStars } from "@/components/ProgressStars";
import { VisualNav } from "@/components/student/VisualNav";
import { NarrationControl } from "@/components/NarrationControl";
import { Play } from "lucide-react";
import { useNarration } from "@/contexts/NarrationContext";
import { DinoCharacter } from "@/components/DinoCharacter";
import { VoiceButton } from "@/components/student/VoiceButton";

export default function StudentHome() {
  const navigate = useNavigate();
  const { speak, isLoading } = useNarration();
  const [dinoState, setDinoState] = useState<"idle" | "talking" | "happy">("idle");

  useEffect(() => {
    speak("Oi! Eu sou o Dino! Vamos aprender palavras incríveis hoje?");
  }, [speak]);

  const handleDinoClick = () => {
    setDinoState("talking");
    speak("Clique no botão verde para começar!", undefined, () => setDinoState("idle"));
  };

  const handleStartClick = () => {
    setDinoState("happy");
    speak("Vamos lá! Escolha uma atividade!", undefined, () => setDinoState("idle"));
    setTimeout(() => navigate("/atividades"), 1000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Progress Stars */}
      <div className="flex justify-center pt-6 pb-4">
        <ProgressStars earned={3} total={5} />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex items-center justify-center px-4 pb-24">
        <div className="w-full max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Dino Character */}
            <div className="flex justify-center">
              <DinoCharacter 
                className="w-56 h-56 sm:w-72 sm:h-72"
                state={dinoState}
                onClick={handleDinoClick}
                isLoading={isLoading}
              />
            </div>

            {/* Action Button & Stats */}
            <div className="space-y-6">
              <VoiceButton
                icon={Play}
                narration="Clique aqui para começar a atividade"
                onClick={handleStartClick}
                size="xl"
                className="w-full h-28 text-3xl font-bold rounded-3xl"
              >
                <span className="ml-3">Começar</span>
              </VoiceButton>

              <div className="grid grid-cols-3 gap-4">
                <Card className="p-4 text-center border-2 border-border shadow-[var(--shadow-card)] hover:scale-105 transition-transform cursor-pointer bg-card">
                  <div className="text-4xl mb-2">📚</div>
                  <div className="text-3xl font-bold text-primary">12</div>
                  <div className="text-sm text-muted-foreground mt-1">Palavras</div>
                </Card>
                <Card className="p-4 text-center border-2 border-border shadow-[var(--shadow-card)] hover:scale-105 transition-transform cursor-pointer bg-card">
                  <div className="text-4xl mb-2">🔥</div>
                  <div className="text-3xl font-bold text-secondary">5</div>
                  <div className="text-sm text-muted-foreground mt-1">Sequência</div>
                </Card>
                <Card className="p-4 text-center border-2 border-border shadow-[var(--shadow-card)] hover:scale-105 transition-transform cursor-pointer bg-card">
                  <div className="text-4xl mb-2">⭐</div>
                  <div className="text-3xl font-bold text-primary">85%</div>
                  <div className="text-sm text-muted-foreground mt-1">Acertos</div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      <VisualNav />
      <NarrationControl />
    </div>
  );
}
