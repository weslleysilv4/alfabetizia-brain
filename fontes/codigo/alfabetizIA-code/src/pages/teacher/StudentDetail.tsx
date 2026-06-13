import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowLeft, Save } from 'lucide-react';
import { LevelBadge } from '@/components/LevelBadge';
import { AudioPlayer } from '@/components/shared/AudioPlayer';
import { MetricIndicator } from '@/components/shared/MetricIndicator';
import { mockStudents } from '@/data/mockUsers';
import { mockRecordings } from '@/data/mockRecordings';
import { getMetricsByStudentId } from '@/data/mockMetrics';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from '@/hooks/use-toast';

const mockEvolutionData = [
  { date: '12/10', fluencia: 65, pronuncia: 68, precisao: 70 },
  { date: '13/10', fluencia: 68, pronuncia: 70, precisao: 72 },
  { date: '14/10', fluencia: 70, pronuncia: 72, precisao: 75 },
  { date: '15/10', fluencia: 75, pronuncia: 75, precisao: 78 },
  { date: '16/10', fluencia: 78, pronuncia: 78, precisao: 80 },
  { date: '17/10', fluencia: 82, pronuncia: 80, precisao: 82 },
  { date: '18/10', fluencia: 85, pronuncia: 85, precisao: 85 },
];

export default function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [notes, setNotes] = useState('');

  const student = mockStudents.find((s) => s.id === id);
  const metrics = getMetricsByStudentId(id || '');
  const recordings = mockRecordings.filter((r) => r.studentId === id);

  if (!student || !metrics) {
    return (
      <div className="p-8">
        <p>Aluno não encontrado</p>
      </div>
    );
  }

  const handleSaveNotes = () => {
    toast({
      title: 'Notas salvas',
      description: 'As anotações foram salvas com sucesso.',
    });
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={() => navigate('/professor/turma')}
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="text-4xl font-bold">Detalhe do Aluno</h1>
      </div>

      {/* Student Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start gap-6">
            <Avatar className="w-24 h-24">
              <AvatarImage src={student.avatar} />
              <AvatarFallback>{student.name.substring(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">{student.name}</h2>
              <div className="flex gap-4 items-center mb-4">
                <LevelBadge level={student.level} />
                <span className="text-muted-foreground">
                  {student.wordsLearned} palavras aprendidas
                </span>
                <span className="text-muted-foreground">
                  Sequência: {student.streak} dias 🔥
                </span>
              </div>
              <div className="flex gap-8">
                <MetricIndicator value={metrics.fluency} showLabel />
                <MetricIndicator value={metrics.pronunciation} showLabel />
                <MetricIndicator value={metrics.accuracy} showLabel />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="recordings">Gravações</TabsTrigger>
          <TabsTrigger value="evolution">Evolução</TabsTrigger>
          <TabsTrigger value="notes">Notas</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Total de Sessões</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{metrics.totalSessions}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Tempo Médio</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{metrics.averageTime} min</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Última Atividade</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold">
                  {metrics.lastActivity.toLocaleDateString('pt-BR')}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recomendações Pedagógicas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <p className="text-sm">
                  <strong>Fluência:</strong> O aluno está progredindo bem. Continue incentivando a leitura em voz alta.
                </p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <p className="text-sm">
                  <strong>Pronúncia:</strong> Excelente! Mantenha o foco em palavras com mais sílabas.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recordings" className="space-y-4 mt-6">
          {recordings.length === 0 ? (
            <Card>
              <CardContent className="py-16 text-center text-muted-foreground">
                Nenhuma gravação disponível
              </CardContent>
            </Card>
          ) : (
            recordings.map((recording) => (
              <Card key={recording.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>Palavra: {recording.transcript}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {recording.timestamp.toLocaleString('pt-BR')}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <MetricIndicator value={recording.accuracy} size="sm" showLabel={false} />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <AudioPlayer audioUrl={recording.audioUrl} />
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Fluência:</span>
                      <span className="ml-2 font-semibold">{recording.fluency}%</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Pronúncia:</span>
                      <span className="ml-2 font-semibold">{recording.pronunciation}%</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Precisão:</span>
                      <span className="ml-2 font-semibold">{recording.accuracy}%</span>
                    </div>
                  </div>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <p className="text-sm">{recording.feedback}</p>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="evolution" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Evolução Semanal</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={mockEvolutionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Line type="monotone" dataKey="fluencia" stroke="#3b82f6" strokeWidth={2} name="Fluência" />
                  <Line type="monotone" dataKey="pronuncia" stroke="#10b981" strokeWidth={2} name="Pronúncia" />
                  <Line type="monotone" dataKey="precisao" stroke="#f59e0b" strokeWidth={2} name="Precisão" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notes" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Notas do Professor</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Adicione suas observações sobre o aluno..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={10}
              />
              <Button onClick={handleSaveNotes}>
                <Save className="w-4 h-4 mr-2" />
                Salvar Notas
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
