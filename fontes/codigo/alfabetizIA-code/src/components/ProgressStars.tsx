import { Star } from "lucide-react";

interface ProgressStarsProps {
  earned: number;
  total: number;
  className?: string;
}

export const ProgressStars = ({ earned, total, className = "" }: ProgressStarsProps) => {
  return (
    <div className={`flex gap-1 ${className}`}>
      {Array.from({ length: total }).map((_, i) => (
        <Star
          key={i}
          className={`w-6 h-6 transition-all duration-300 ${
            i < earned
              ? "fill-secondary text-secondary drop-shadow-md"
              : "fill-muted text-muted-foreground"
          }`}
        />
      ))}
    </div>
  );
};
