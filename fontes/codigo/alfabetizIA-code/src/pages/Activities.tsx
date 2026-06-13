import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { DinoCharacter } from "@/components/DinoCharacter";
import { Card } from "@/components/ui/card";
import { VisualNav } from "@/components/student/VisualNav";
import { NarrationControl } from "@/components/NarrationControl";
import { useNarration } from "@/contexts/NarrationContext";

export default function Activities() {
  const navigate = useNavigate();
  const { speak } = useNarration();
  const [dinoState, setDinoState] = useState<"idle" | "talking">("idle");

  const activities = [
    {
      id: "frutas",
      icon: "🍎",
      narration: "Frutas! Aprenda nomes de frutas deliciosas!",
      wordCount: 8,
    },
    {
      id: "animais",
      icon: "🐱",
      narration: "Animais! Descubra nomes de animais incríveis!",
      wordCount: 10,
    },
    {
      id: "cores",
      icon: "🎨",
      narration: "Cores! Explore o mundo das cores!",
      wordCount: 7,
    },
    {
      id: "objetos",
      icon: "⚽",
      narration: "Objetos! Conheça objetos do dia a dia!",
      wordCount: 12,
    },
  ];

  useEffect(() => {
    speak(
      "Escolha um tema que você goste!",
      () => setDinoState("talking"),
      () => setDinoState("idle")
    );
  }, [speak]);

  const handleActivityHover = (narration: string) => {
    speak(narration, () => setDinoState("talking"), () => setDinoState("idle"));
  };

  return (
    <div className="min-h-screen bg-background p-4 pb-32">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex justify-center">
          <DinoCharacter className="w-40 h-40" state={dinoState} />
        </div>

        <div className="grid grid-cols-2 gap-6">
          {activities.map((activity) => (
            <Card
              key={activity.id}
              className="p-8 cursor-pointer hover:scale-105 transition-all duration-300 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-soft)] border-4 border-border group"
              onClick={() => navigate(`/palavra/${activity.id}`)}
              onMouseEnter={() => handleActivityHover(activity.narration)}
            >
              <div className="text-center space-y-4">
                <div className="text-8xl animate-bounce-in">{activity.icon}</div>
                <div className="flex justify-center gap-2">
                  {Array.from({ length: activity.wordCount }).map((_, i) => (
                    <div key={i} className="w-2 h-2 rounded-full bg-primary" />
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <VisualNav />
      <NarrationControl />
    </div>
  );
}
