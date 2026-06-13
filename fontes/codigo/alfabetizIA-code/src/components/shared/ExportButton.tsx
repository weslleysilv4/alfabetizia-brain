import { Download, FileText, FileSpreadsheet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from '@/hooks/use-toast';

interface ExportButtonProps {
  onExportCSV?: () => void;
  onExportPDF?: () => void;
  disabled?: boolean;
}

export const ExportButton = ({ onExportCSV, onExportPDF, disabled }: ExportButtonProps) => {
  const handleExportCSV = () => {
    if (onExportCSV) {
      onExportCSV();
    } else {
      toast({
        title: 'Exportando CSV',
        description: 'Seu relatório está sendo gerado...',
      });
      // Mock export
      setTimeout(() => {
        toast({
          title: 'Download concluído',
          description: 'Relatório exportado com sucesso!',
        });
      }, 1500);
    }
  };

  const handleExportPDF = () => {
    if (onExportPDF) {
      onExportPDF();
    } else {
      toast({
        title: 'Exportando PDF',
        description: 'Seu relatório está sendo gerado...',
      });
      // Mock export
      setTimeout(() => {
        toast({
          title: 'Download concluído',
          description: 'Relatório exportado com sucesso!',
        });
      }, 1500);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" disabled={disabled}>
          <Download className="w-4 h-4 mr-2" />
          Exportar
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={handleExportCSV}>
          <FileSpreadsheet className="w-4 h-4 mr-2" />
          Exportar CSV
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportPDF}>
          <FileText className="w-4 h-4 mr-2" />
          Exportar PDF
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
