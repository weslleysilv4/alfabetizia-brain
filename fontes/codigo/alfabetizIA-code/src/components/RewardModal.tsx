import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Star, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface RewardModalProps {
  open: boolean;
  onClose: () => void;
  starsEarned: number;
  levelUp?: boolean;
  newLevel?: string;
}

export const RewardModal = ({
  open,
  onClose,
  starsEarned,
  levelUp = false,
  newLevel,
}: RewardModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md text-center">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold">
            {levelUp ? '🎉 Parabéns!' : '⭐ Ótimo Trabalho!'}
          </DialogTitle>
        </DialogHeader>
        
        <div className="py-8 space-y-6">
          {levelUp ? (
            <>
              <Trophy className="w-24 h-24 mx-auto text-secondary animate-bounce" />
              <div className="space-y-2">
                <p className="text-2xl font-bold">Você subiu de nível!</p>
                <p className="text-xl text-muted-foreground">{newLevel}</p>
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-center gap-2">
                {Array.from({ length: starsEarned }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-12 h-12 fill-secondary text-secondary animate-scale-in"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                ))}
              </div>
              <p className="text-xl font-semibold">
                Você ganhou {starsEarned} {starsEarned === 1 ? 'estrela' : 'estrelas'}!
              </p>
            </>
          )}
          
          <Button onClick={onClose} size="lg" className="mt-4">
            Continuar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
