import { Home, BookOpen, Trophy } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { VoiceButton } from "./VoiceButton";

export const VisualNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, path: "/", narration: "Ir para casa" },
    { icon: BookOpen, path: "/atividades", narration: "Ver atividades" },
    { icon: Trophy, path: "/progresso", narration: "Ver seu progresso" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t-2 border-border shadow-[var(--shadow-soft)] z-40">
      <div className="flex justify-around items-center py-3 max-w-md mx-auto">
        {navItems.map((item) => (
          <VoiceButton
            key={item.path}
            icon={item.icon}
            narration={item.narration}
            onClick={() => navigate(item.path)}
            variant={location.pathname === item.path ? "default" : "secondary"}
            size="lg"
            className={location.pathname === item.path ? "ring-2 ring-primary ring-offset-2" : ""}
          />
        ))}
      </div>
    </div>
  );
};
