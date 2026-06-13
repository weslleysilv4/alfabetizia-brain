import { Card } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";

interface ActivityCardProps {
  title: string;
  description: string;
  icon: string;
  wordCount: number;
  onClick: () => void;
}

export const ActivityCard = ({
  title,
  description,
  icon,
  wordCount,
  onClick,
}: ActivityCardProps) => {
  return (
    <Card
      onClick={onClick}
      className="p-6 cursor-pointer hover:scale-[1.02] transition-all duration-300 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-soft)] border-2 border-border group"
    >
      <div className="flex items-center gap-4">
        <div className="text-5xl">{icon}</div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-foreground mb-1">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
          <p className="text-sm text-muted-foreground mt-1">
            {wordCount} palavras
          </p>
        </div>
        <ChevronRight className="w-6 h-6 text-primary group-hover:translate-x-1 transition-transform" />
      </div>
    </Card>
  );
};
