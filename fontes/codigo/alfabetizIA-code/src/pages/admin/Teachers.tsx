import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/shared/DataTable';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Plus, Mail, Trash2 } from 'lucide-react';
import { mockTeachers } from '@/data/mockUsers';
import { User } from '@/types';
import { toast } from '@/hooks/use-toast';

export default function Teachers() {
  const [teachers, setTeachers] = useState<User[]>(mockTeachers);

  const handleAdd = () => {
    toast({
      title: 'Adicionar professor',
      description: 'Funcionalidade em desenvolvimento.',
    });
  };

  const handleRemove = (teacher: User) => {
    setTeachers(teachers.filter((t) => t.id !== teacher.id));
    toast({
      title: 'Professor removido',
      description: `${teacher.name} foi removido com sucesso.`,
    });
  };

  const handleInvite = (teacher: User) => {
    toast({
      title: 'Convite enviado',
      description: `Um convite foi enviado para ${teacher.email}`,
    });
  };

  const tableData = teachers.map((teacher) => ({
    ...teacher,
  }));

  const columns = [
    {
      header: 'Professor',
      accessor: (row: User) => (
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={row.avatar} />
            <AvatarFallback>{row.name.substring(0, 2)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{row.name}</p>
            <p className="text-sm text-muted-foreground">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Ações',
      accessor: (row: User) => (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleInvite(row)}
          >
            <Mail className="w-3 h-3 mr-1" />
            Convidar
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleRemove(row)}
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold">Gerenciar Professores</h1>
        <Button onClick={handleAdd}>
          <Plus className="w-4 h-4 mr-2" />
          Adicionar Professor
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Professores da Escola</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={tableData}
            columns={columns}
            searchPlaceholder="Buscar professor..."
          />
        </CardContent>
      </Card>
    </div>
  );
}
