import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { useStudentStore } from "@/stores/studentStore";
import { useProgressStore } from "@/stores/progressStore";
import { VoiceButton } from "@/components/student/VoiceButton";
import { VisualNav } from "@/components/student/VisualNav";
import { NarrationControl } from "@/components/NarrationControl";
import { useNarration } from "@/contexts/NarrationContext";

const mockWeeklyData = [
  { day: "S", words: 2 },
  { day: "T", words: 3 },
  { day: "Q", words: 4 },
  { day: "Q", words: 2 },
  { day: "S", words: 5 },
  { day: "S", words: 3 },
  { day: "D", words: 4 },
];

export default function Progress() {
  const navigate = useNavigate();
  const { currentStudent } = useStudentStore();
  const { badges } = useProgressStore();
  const { speak } = useNarration();
  const [selectedBadge, setSelectedBadge] = useState<string | null>(null);

  useEffect(() => {
    speak(
      `Você já aprendeu ${currentStudent?.wordsLearned || 0} palavras! Continue assim!`
    );
  }, [speak, currentStudent]);

  const handleBadgeClick = (badge: typeof badges[0]) => {
    if (badge.unlocked) {
      setSelectedBadge(badge.id);
      speak(badge.description);
    } else {
      speak("Esta conquista ainda está bloqueada. Continue praticando!");
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 pb-32">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center gap-4">
          <VoiceButton
            icon={ArrowLeft}
            narration="Voltar para casa"
            onClick={() => navigate("/")}
            variant="secondary"
            size="default"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-8 text-center border-2 border-border shadow-[var(--shadow-card)] hover:scale-105 transition-transform">
            <div className="text-7xl mb-4">🎯</div>
            <div className="text-5xl font-bold text-primary">
              {currentStudent?.level || 1}
            </div>
          </Card>

          <Card className="p-8 text-center border-2 border-border shadow-[var(--shadow-card)] hover:scale-105 transition-transform">
            <div className="text-7xl mb-4">⭐</div>
            <div className="text-5xl font-bold text-primary">
              {currentStudent?.totalStars || 0}
            </div>
          </Card>

          <Card className="p-8 text-center border-2 border-border shadow-[var(--shadow-card)] hover:scale-105 transition-transform">
            <div className="text-7xl mb-4">📚</div>
            <div className="text-5xl font-bold text-primary">
              {currentStudent?.wordsLearned || 0}
            </div>
          </Card>

          <Card className="p-8 text-center border-2 border-border shadow-[var(--shadow-card)] hover:scale-105 transition-transform">
            <div className="text-7xl mb-4">🔥</div>
            <div className="text-5xl font-bold text-primary">
              {currentStudent?.streak || 0}
            </div>
          </Card>
        </div>

        <Card className="p-6 border-2 border-border shadow-[var(--shadow-card)]">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockWeeklyData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="day" />
              <YAxis />
              <Line
                type="monotone"
                dataKey="words"
                stroke="hsl(var(--primary))"
                strokeWidth={4}
                dot={{ fill: "hsl(var(--primary))", r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 border-2 border-border shadow-[var(--shadow-card)]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {badges.map((badge) => (
              <button
                key={badge.id}
                onClick={() => handleBadgeClick(badge)}
                className={`p-6 rounded-xl border-2 text-center transition-all ${
                  badge.unlocked
                    ? "border-primary bg-primary/10 hover:scale-110 active:scale-95"
                    : "border-muted bg-muted/30 opacity-50"
                } ${selectedBadge === badge.id ? "ring-4 ring-primary ring-offset-2" : ""}`}
              >
                <div className="text-6xl mb-2">{badge.icon}</div>
              </button>
            ))}
          </div>
        </Card>
      </div>

      <VisualNav />
      <NarrationControl />
    </div>
  );
}
