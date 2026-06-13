import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';

export default function AdminSettings() {
  const [schoolName, setSchoolName] = useState('Escola Municipal Santos Dumont');
  const [retentionPeriod, setRetentionPeriod] = useState('12');
  const [maxRecordingTime, setMaxRecordingTime] = useState('10');

  const handleSave = () => {
    toast({
      title: 'Configurações salvas',
      description: 'As configurações da escola foram atualizadas.',
    });
  };

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-4xl font-bold">Configurações da Escola</h1>

      <Card>
        <CardHeader>
          <CardTitle>Informações da Escola</CardTitle>
          <CardDescription>
            Dados básicos da instituição
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="schoolName">Nome da Escola</Label>
            <Input
              id="schoolName"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Configurações de Gravação</CardTitle>
          <CardDescription>
            Controle de captação de áudio
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="maxRecording">Tempo Máximo de Gravação (segundos)</Label>
            <Select value={maxRecordingTime} onValueChange={setMaxRecordingTime}>
              <SelectTrigger id="maxRecording">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 segundos</SelectItem>
                <SelectItem value="10">10 segundos</SelectItem>
                <SelectItem value="15">15 segundos</SelectItem>
                <SelectItem value="20">20 segundos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Política de Retenção de Dados</CardTitle>
          <CardDescription>
            Tempo de armazenamento das gravações
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="retention">Período de Retenção</Label>
            <Select value={retentionPeriod} onValueChange={setRetentionPeriod}>
              <SelectTrigger id="retention">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="6">6 meses</SelectItem>
                <SelectItem value="12">12 meses</SelectItem>
                <SelectItem value="24">24 meses</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">
              As gravações serão automaticamente excluídas após este período.
            </p>
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} size="lg">
        Salvar Configurações
      </Button>
    </div>
  );
}
