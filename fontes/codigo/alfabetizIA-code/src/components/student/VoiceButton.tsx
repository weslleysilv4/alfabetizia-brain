import { Button } from "@/components/ui/button";
import { useNarration } from "@/contexts/NarrationContext";
import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface VoiceButtonProps {
  icon: LucideIcon;
  narration: string;
  onClick?: () => void;
  variant?: "default" | "secondary" | "destructive";
  size?: "default" | "lg" | "xl";
  className?: string;
  children?: ReactNode;
}

export const VoiceButton = ({
  icon: Icon,
  narration,
  onClick,
  variant = "default",
  size = "lg",
  className = "",
  children,
}: VoiceButtonProps) => {
  const { speak } = useNarration();

  const handleMouseEnter = () => {
    speak(narration);
  };

  const sizeClasses = {
    default: "w-16 h-16",
    lg: "w-20 h-20",
    xl: children ? "w-auto min-w-[12rem]" : "w-24 h-24",
  };

  const iconSizes = {
    default: 24,
    lg: 28,
    xl: 32,
  };

  return (
    <Button
      variant={variant}
      size="lg"
      onMouseEnter={handleMouseEnter}
      onClick={onClick}
      className={`${sizeClasses[size]} ${!children ? 'h-20' : 'h-auto py-4'} rounded-2xl shadow-[var(--shadow-soft)] transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 ${className}`}
      aria-label={narration}
    >
      <Icon size={iconSizes[size]} strokeWidth={2.5} />
      {children}
    </Button>
  );
};
