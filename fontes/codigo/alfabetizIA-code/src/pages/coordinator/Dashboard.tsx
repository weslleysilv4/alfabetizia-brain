import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ExportButton } from '@/components/shared/ExportButton';
import { SchoolComparisonChart } from '@/components/coordinator/SchoolComparisonChart';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import { TrendingUp, Users, School, BookOpen } from 'lucide-react';

const mockSchoolData = [
  { name: 'E.M. Santos Dumont', fluencia: 85, pronuncia: 82, precisao: 87, alunos: 145 },
  { name: 'E.E. Machado de Assis', fluencia: 78, pronuncia: 75, precisao: 80, alunos: 210 },
  { name: 'E.M. Villa-Lobos', fluencia: 90, pronuncia: 88, precisao: 92, alunos: 98 },
  { name: 'E.E. Castro Alves', fluencia: 72, pronuncia: 70, precisao: 74, alunos: 180 },
];

export default function CoordinatorDashboard() {
  const [municipality, setMunicipality] = useState('sao-paulo');
  const [period, setPeriod] = useState('30days');

  const totalStudents = mockSchoolData.reduce((acc, s) => acc + s.alunos, 0);
  const avgFluency = Math.round(
    mockSchoolData.reduce((acc, s) => acc + s.fluencia, 0) / mockSchoolData.length
  );
  const avgPronunciation = Math.round(
    mockSchoolData.reduce((acc, s) => acc + s.pronuncia, 0) / mockSchoolData.length
  );
  const avgAccuracy = Math.round(
    mockSchoolData.reduce((acc, s) => acc + s.precisao, 0) / mockSchoolData.length
  );

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold">Dashboard do Coordenador</h1>
            <p className="text-muted-foreground">Visão geral por município e escola</p>
          </div>
          <ExportButton />
        </div>

        <div className="flex gap-4">
          <Select value={municipality} onValueChange={setMunicipality}>
            <SelectTrigger className="w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sao-paulo">São Paulo</SelectItem>
              <SelectItem value="campinas">Campinas</SelectItem>
              <SelectItem value="santos">Santos</SelectItem>
            </SelectContent>
          </Select>

          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Últimos 7 dias</SelectItem>
              <SelectItem value="30days">Últimos 30 dias</SelectItem>
              <SelectItem value="90days">Últimos 90 dias</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total de Alunos</CardTitle>
              <Users className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{totalStudents}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Em {mockSchoolData.length} escolas
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Fluência Média</CardTitle>
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{avgFluency}%</div>
              <p className="text-xs text-green-600 mt-1">+2% vs. mês anterior</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pronúncia Média</CardTitle>
              <BookOpen className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{avgPronunciation}%</div>
              <p className="text-xs text-green-600 mt-1">+1.5% vs. mês anterior</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Precisão Média</CardTitle>
              <School className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{avgAccuracy}%</div>
              <p className="text-xs text-green-600 mt-1">+3% vs. mês anterior</p>
            </CardContent>
          </Card>
        </div>

        {/* Chart */}
        <SchoolComparisonChart data={mockSchoolData} />

        {/* School Ranking */}
        <Card>
          <CardHeader>
            <CardTitle>Ranking de Escolas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockSchoolData
                .sort((a, b) => b.precisao - a.precisao)
                .map((school, index) => (
                  <div
                    key={school.name}
                    className="flex items-center justify-between p-4 rounded-lg border"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-semibold">{school.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {school.alunos} alunos
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-6 text-sm">
                      <div className="text-center">
                        <p className="text-muted-foreground">Fluência</p>
                        <p className="font-semibold">{school.fluencia}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Pronúncia</p>
                        <p className="font-semibold">{school.pronuncia}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Precisão</p>
                        <p className="font-semibold">{school.precisao}%</p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
