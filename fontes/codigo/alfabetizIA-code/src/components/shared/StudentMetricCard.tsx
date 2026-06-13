import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Student } from '@/types';
import { StudentMetrics } from '@/types';

interface StudentMetricCardProps {
  student: Student;
  metrics: StudentMetrics;
  onClick?: () => void;
}

const getStatusColor = (value: number) => {
  if (value >= 80) return 'text-green-600 bg-green-100 dark:bg-green-900/20';
  if (value >= 50) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
  return 'text-red-600 bg-red-100 dark:bg-red-900/20';
};

const TrendIcon = ({ trend }: { trend: 'up' | 'down' | 'stable' }) => {
  if (trend === 'up') return <TrendingUp className="w-4 h-4 text-green-600" />;
  if (trend === 'down') return <TrendingDown className="w-4 h-4 text-red-600" />;
  return <Minus className="w-4 h-4 text-muted-foreground" />;
};

export const StudentMetricCard = ({ student, metrics, onClick }: StudentMetricCardProps) => {
  const avgScore = Math.round((metrics.fluency + metrics.pronunciation + metrics.accuracy) / 3);

  return (
    <Card
      onClick={onClick}
      className={`p-4 cursor-pointer hover:scale-[1.02] transition-all ${
        onClick ? 'hover:shadow-lg' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        <Avatar className="w-16 h-16">
          <AvatarImage src={student.avatar} alt={student.name} />
          <AvatarFallback>{student.name.substring(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-lg truncate">{student.name}</h3>
            <TrendIcon trend={metrics.trend} />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className={`rounded-lg px-2 py-1 text-center ${getStatusColor(metrics.fluency)}`}>
              <p className="text-xs font-medium">Fluência</p>
              <p className="text-lg font-bold">{metrics.fluency}%</p>
            </div>
            <div className={`rounded-lg px-2 py-1 text-center ${getStatusColor(metrics.pronunciation)}`}>
              <p className="text-xs font-medium">Pronúncia</p>
              <p className="text-lg font-bold">{metrics.pronunciation}%</p>
            </div>
            <div className={`rounded-lg px-2 py-1 text-center ${getStatusColor(metrics.accuracy)}`}>
              <p className="text-xs font-medium">Precisão</p>
              <p className="text-lg font-bold">{metrics.accuracy}%</p>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>{metrics.wordsCompleted} palavras</span>
            <span>{metrics.totalSessions} sessões</span>
          </div>
        </div>
      </div>
    </Card>
  );
};
