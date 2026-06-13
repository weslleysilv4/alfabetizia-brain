import { Loader2 } from "lucide-react";
import dinoIdleImg from "@/assets/dino-idle-new.png";
import dinoTalkingImg from "@/assets/dino-talking-new.png";
import dinoHappyImg from "@/assets/dino-happy-new.png";

type DinoState = "idle" | "talking" | "happy" | "encouraging" | "celebrating";

interface DinoCharacterProps {
  className?: string;
  state?: DinoState;
  onClick?: () => void;
  isLoading?: boolean;
}

export const DinoCharacter = ({ 
  className = "", 
  state = "idle",
  onClick,
  isLoading = false
}: DinoCharacterProps) => {
  const getDinoImage = () => {
    switch (state) {
      case "talking":
        return dinoTalkingImg;
      case "happy":
      case "encouraging":
      case "celebrating":
        return dinoHappyImg;
      default:
        return dinoIdleImg;
    }
  };

  const getAnimationClass = () => {
    switch (state) {
      case "happy":
      case "celebrating":
        return "animate-bounce-in";
      case "talking":
        return "animate-scale-in";
      default:
        return "animate-fade-in";
    }
  };

  return (
    <div 
      className={`${getAnimationClass()} ${className} cursor-pointer relative transition-transform hover:scale-105`}
      onClick={onClick}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 rounded-full backdrop-blur-sm z-10">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-2" />
            <p className="text-sm text-muted-foreground font-medium">O Dino está pensando...</p>
          </div>
        </div>
      )}
      <img 
        src={getDinoImage()} 
        alt="Dino - seu amigo de alfabetização" 
        className="w-full h-full object-contain drop-shadow-2xl"
      />
    </div>
  );
};
