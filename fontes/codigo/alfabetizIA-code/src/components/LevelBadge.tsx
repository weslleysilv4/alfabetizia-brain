import { Badge } from '@/components/ui/badge';

interface LevelBadgeProps {
  level: 'explorer' | 'junior_reader' | 'master';
  size?: 'sm' | 'md' | 'lg';
}

const levelConfig = {
  explorer: {
    label: 'Explorador',
    icon: '🔍',
    color: 'bg-blue-500 text-white',
  },
  junior_reader: {
    label: 'Leitor Júnior',
    icon: '📖',
    color: 'bg-purple-500 text-white',
  },
  master: {
    label: 'Mestre das Palavras',
    icon: '👑',
    color: 'bg-amber-500 text-white',
  },
};

export const LevelBadge = ({ level, size = 'md' }: LevelBadgeProps) => {
  const config = levelConfig[level];
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2',
  };

  return (
    <Badge className={`${config.color} ${sizeClasses[size]} font-semibold`}>
      <span className="mr-1">{config.icon}</span>
      {config.label}
    </Badge>
  );
};
