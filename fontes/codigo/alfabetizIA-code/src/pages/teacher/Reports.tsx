import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/shared/DataTable';
import { ExportButton } from '@/components/shared/ExportButton';
import { mockStudents } from '@/data/mockUsers';
import { mockMetrics } from '@/data/mockMetrics';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Reports() {
  const [period, setPeriod] = useState('7days');

  const tableData = mockStudents.map((student) => {
    const metrics = mockMetrics.find((m) => m.studentId === student.id);
    return {
      nome: student.name,
      palavras: metrics?.wordsCompleted || 0,
      sessoes: metrics?.totalSessions || 0,
      fluencia: `${metrics?.fluency || 0}%`,
      pronuncia: `${metrics?.pronunciation || 0}%`,
      precisao: `${metrics?.accuracy || 0}%`,
    };
  });

  const columns = [
    { header: 'Nome', accessor: 'nome' as const },
    { header: 'Palavras', accessor: 'palavras' as const },
    { header: 'Sessões', accessor: 'sessoes' as const },
    { header: 'Fluência', accessor: 'fluencia' as const },
    { header: 'Pronúncia', accessor: 'pronuncia' as const },
    { header: 'Precisão', accessor: 'precisao' as const },
  ];

  const avgFluency = Math.round(mockMetrics.reduce((acc, m) => acc + m.fluency, 0) / mockMetrics.length);
  const avgPronunciation = Math.round(mockMetrics.reduce((acc, m) => acc + m.pronunciation, 0) / mockMetrics.length);
  const avgAccuracy = Math.round(mockMetrics.reduce((acc, m) => acc + m.accuracy, 0) / mockMetrics.length);
  const totalWords = mockMetrics.reduce((acc, m) => acc + m.wordsCompleted, 0);

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold">Relatórios</h1>
        <ExportButton />
      </div>

      <div className="flex gap-4 items-center">
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7days">Últimos 7 dias</SelectItem>
            <SelectItem value="30days">Últimos 30 dias</SelectItem>
            <SelectItem value="90days">Últimos 90 dias</SelectItem>
            <SelectItem value="all">Todo período</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Fluência Média</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{avgFluency}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Pronúncia Média</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{avgPronunciation}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Precisão Média</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{avgAccuracy}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Total de Palavras</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{totalWords}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Desempenho por Aluno</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={tableData}
            columns={columns}
            searchPlaceholder="Buscar aluno..."
          />
        </CardContent>
      </Card>
    </div>
  );
}
