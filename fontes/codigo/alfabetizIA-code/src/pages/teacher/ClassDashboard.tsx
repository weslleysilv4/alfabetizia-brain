import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StudentMetricCard } from '@/components/shared/StudentMetricCard';
import { EmptyState } from '@/components/shared/EmptyState';
import { Search, Users } from 'lucide-react';
import { mockStudents } from '@/data/mockUsers';
import { mockMetrics, getMetricsByStudentId } from '@/data/mockMetrics';

export default function ClassDashboard() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = mockStudents.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const studentsNeedingAttention = filteredStudents.filter((student) => {
    const metrics = getMetricsByStudentId(student.id);
    return metrics && metrics.accuracy < 70;
  });

  const topStudents = filteredStudents.filter((student) => {
    const metrics = getMetricsByStudentId(student.id);
    return metrics && metrics.accuracy >= 90;
  });

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2">Minha Turma</h1>
        <p className="text-muted-foreground">
          Turma 1º A • {mockStudents.length} alunos
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Buscar aluno..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 max-w-md"
        />
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">
            Todos ({filteredStudents.length})
          </TabsTrigger>
          <TabsTrigger value="attention">
            Precisa Atenção ({studentsNeedingAttention.length})
          </TabsTrigger>
          <TabsTrigger value="top">
            Destaques ({topStudents.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4 mt-6">
          {filteredStudents.length === 0 ? (
            <EmptyState
              icon={<Users />}
              title="Nenhum aluno encontrado"
              description="Tente ajustar sua busca"
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredStudents.map((student) => {
                const metrics = getMetricsByStudentId(student.id);
                return metrics ? (
                  <StudentMetricCard
                    key={student.id}
                    student={student}
                    metrics={metrics}
                    onClick={() => navigate(`/professor/aluno/${student.id}`)}
                  />
                ) : null;
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="attention" className="space-y-4 mt-6">
          {studentsNeedingAttention.length === 0 ? (
            <EmptyState
              icon="🎉"
              title="Todos os alunos estão bem!"
              description="Nenhum aluno precisa de atenção especial no momento"
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {studentsNeedingAttention.map((student) => {
                const metrics = getMetricsByStudentId(student.id);
                return metrics ? (
                  <StudentMetricCard
                    key={student.id}
                    student={student}
                    metrics={metrics}
                    onClick={() => navigate(`/professor/aluno/${student.id}`)}
                  />
                ) : null;
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="top" className="space-y-4 mt-6">
          {topStudents.length === 0 ? (
            <EmptyState
              icon="⭐"
              title="Ainda não há destaques"
              description="Continue praticando para aparecer aqui!"
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {topStudents.map((student) => {
                const metrics = getMetricsByStudentId(student.id);
                return metrics ? (
                  <StudentMetricCard
                    key={student.id}
                    student={student}
                    metrics={metrics}
                    onClick={() => navigate(`/professor/aluno/${student.id}`)}
                  />
                ) : null;
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
