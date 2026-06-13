import { useEffect, useRef } from 'react';

interface AudioVisualizerProps {
  isRecording: boolean;
  className?: string;
}

export const AudioVisualizer = ({ isRecording, className = '' }: AudioVisualizerProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    if (!isRecording || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Simple animated bars
      const barCount = 40;
      const barWidth = width / barCount;

      for (let i = 0; i < barCount; i++) {
        const barHeight = Math.random() * height * 0.6 + 10;
        const x = i * barWidth;
        const y = centerY - barHeight / 2;

        ctx.fillStyle = 'hsl(var(--primary))';
        ctx.fillRect(x, y, barWidth - 2, barHeight);
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRecording]);

  if (!isRecording) return null;

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        width={600}
        height={100}
        className="w-full h-24 rounded-lg bg-muted/30"
      />
    </div>
  );
};
