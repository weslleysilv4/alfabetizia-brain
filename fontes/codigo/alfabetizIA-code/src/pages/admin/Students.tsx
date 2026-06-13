import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/shared/DataTable';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Upload, Plus, Trash2 } from 'lucide-react';
import { mockStudents } from '@/data/mockUsers';
import { Student } from '@/types';
import { LevelBadge } from '@/components/LevelBadge';
import { toast } from '@/hooks/use-toast';

export default function Students() {
  const [students, setStudents] = useState<Student[]>(mockStudents);

  const handleImportCSV = () => {
    toast({
      title: 'Importar CSV',
      description: 'Selecione um arquivo CSV com os dados dos alunos.',
    });
  };

  const handleAdd = () => {
    toast({
      title: 'Adicionar aluno',
      description: 'Funcionalidade em desenvolvimento.',
    });
  };

  const handleRemove = (student: Student) => {
    setStudents(students.filter((s) => s.id !== student.id));
    toast({
      title: 'Aluno removido',
      description: `${student.name} foi removido com sucesso.`,
    });
  };

  const tableData = students.map((student) => ({
    ...student,
  }));

  const columns = [
    {
      header: 'Aluno',
      accessor: (row: Student) => (
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={row.avatar} />
            <AvatarFallback>{row.name.substring(0, 2)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{row.name}</p>
            <LevelBadge level={row.level} size="sm" />
          </div>
        </div>
      ),
    },
    {
      header: 'Palavras',
      accessor: 'wordsLearned' as const,
    },
    {
      header: 'Estrelas',
      accessor: 'totalStars' as const,
    },
    {
      header: 'Precisão',
      accessor: (row: Student) => `${row.accuracy}%`,
    },
    {
      header: 'Ações',
      accessor: (row: Student) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleRemove(row)}
        >
          <Trash2 className="w-3 h-3" />
        </Button>
      ),
    },
  ];

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold">Gerenciar Alunos</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleImportCSV}>
            <Upload className="w-4 h-4 mr-2" />
            Importar CSV
          </Button>
          <Button onClick={handleAdd}>
            <Plus className="w-4 h-4 mr-2" />
            Adicionar Aluno
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Alunos Cadastrados ({students.length})</CardTitle>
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
