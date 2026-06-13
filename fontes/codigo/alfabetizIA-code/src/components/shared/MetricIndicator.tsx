interface MetricIndicatorProps {
  value: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const getColor = (value: number) => {
  if (value >= 80) return 'text-green-600 bg-green-100 dark:bg-green-900/20 border-green-300';
  if (value >= 50) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 border-yellow-300';
  return 'text-red-600 bg-red-100 dark:bg-red-900/20 border-red-300';
};

const getSize = (size: 'sm' | 'md' | 'lg') => {
  if (size === 'sm') return 'w-12 h-12 text-sm';
  if (size === 'lg') return 'w-20 h-20 text-2xl';
  return 'w-16 h-16 text-lg';
};

export const MetricIndicator = ({ value, size = 'md', showLabel = true }: MetricIndicatorProps) => {
  const color = getColor(value);
  const sizeClass = getSize(size);

  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`${sizeClass} ${color} rounded-full border-2 flex items-center justify-center font-bold`}
      >
        {value}%
      </div>
      {showLabel && (
        <span className="text-xs text-muted-foreground">
          {value >= 80 ? 'Ótimo' : value >= 50 ? 'Bom' : 'Precisa atenção'}
        </span>
      )}
    </div>
  );
};
