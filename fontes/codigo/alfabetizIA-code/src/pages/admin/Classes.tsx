import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/shared/DataTable';
import { ClassDialog } from '@/components/admin/ClassDialog';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { mockClasses } from '@/data/mockClasses';
import { Class } from '@/types';
import { toast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function Classes() {
  const [classes, setClasses] = useState<Class[]>(mockClasses);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<Class | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [classToDelete, setClassToDelete] = useState<Class | null>(null);

  const handleCreate = () => {
    setEditingClass(null);
    setDialogOpen(true);
  };

  const handleEdit = (cls: Class) => {
    setEditingClass(cls);
    setDialogOpen(true);
  };

  const handleDelete = (cls: Class) => {
    setClassToDelete(cls);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (classToDelete) {
      setClasses(classes.filter((c) => c.id !== classToDelete.id));
      toast({
        title: 'Turma excluída',
        description: `A turma ${classToDelete.name} foi excluída com sucesso.`,
      });
    }
    setDeleteDialogOpen(false);
    setClassToDelete(null);
  };

  const handleSave = (data: Partial<Class>) => {
    if (editingClass) {
      // Edit
      setClasses(
        classes.map((c) =>
          c.id === editingClass.id ? { ...c, ...data } : c
        )
      );
      toast({
        title: 'Turma atualizada',
        description: 'As alterações foram salvas com sucesso.',
      });
    } else {
      // Create
      const newClass: Class = {
        id: `c${Date.now()}`,
        name: data.name || '',
        schoolId: data.schoolId || 's1',
        teacherId: data.teacherId || '',
        studentIds: [],
        createdAt: new Date(),
      };
      setClasses([...classes, newClass]);
      toast({
        title: 'Turma criada',
        description: `A turma ${newClass.name} foi criada com sucesso.`,
      });
    }
    setDialogOpen(false);
  };

  const tableData = classes.map((cls) => ({
    ...cls,
    alunos: cls.studentIds.length,
    dataStr: cls.createdAt.toLocaleDateString('pt-BR'),
  }));

  const columns = [
    { header: 'Nome', accessor: 'name' as const },
    { header: 'Alunos', accessor: 'alunos' as const },
    { header: 'Criada em', accessor: 'dataStr' as const },
    {
      header: 'Ações',
      accessor: (row: typeof tableData[0]) => (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleEdit(row as Class)}
          >
            <Pencil className="w-3 h-3" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleDelete(row as Class)}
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
        <h1 className="text-4xl font-bold">Gerenciar Turmas</h1>
        <Button onClick={handleCreate}>
          <Plus className="w-4 h-4 mr-2" />
          Nova Turma
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Turmas Cadastradas</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={tableData}
            columns={columns}
            searchPlaceholder="Buscar turma..."
          />
        </CardContent>
      </Card>

      <ClassDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        classData={editingClass}
        onSave={handleSave}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir a turma <strong>{classToDelete?.name}</strong>?
              Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>Excluir</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
