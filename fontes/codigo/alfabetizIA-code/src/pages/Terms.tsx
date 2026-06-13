import { useState } from 'react';
import { ArrowLeft, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';

export default function Terms() {
  const navigate = useNavigate();
  const [accepted, setAccepted] = useState(false);

  const handleAccept = () => {
    if (!accepted) {
      toast({
        title: 'Atenção',
        description: 'Você precisa aceitar os termos para continuar.',
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: 'Termos aceitos',
      description: 'Seu consentimento foi registrado com sucesso.',
    });
  };

  const handleDownload = () => {
    toast({
      title: 'Download iniciado',
      description: 'O PDF dos termos está sendo baixado.',
    });
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate('/')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-4xl font-bold">Termos de Uso e Consentimento</h1>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Termo de Consentimento - LGPD</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none dark:prose-invert space-y-4">
            <h3>1. Coleta e Uso de Dados</h3>
            <p>
              Este aplicativo coleta gravações de áudio para fins educacionais, com o objetivo de
              auxiliar no processo de alfabetização. Os dados são utilizados exclusivamente para:
            </p>
            <ul>
              <li>Análise de fluência, pronúncia e precisão na leitura</li>
              <li>Geração de relatórios pedagógicos para professores</li>
              <li>Acompanhamento do progresso individual do aluno</li>
            </ul>

            <h3>2. Armazenamento e Retenção</h3>
            <p>
              As gravações de áudio são armazenadas de forma segura e criptografada por um período
              de <strong>12 meses</strong>. Após este período, os dados são automaticamente excluídos.
            </p>

            <h3>3. Direitos do Titular</h3>
            <p>
              De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:
            </p>
            <ul>
              <li>Acessar seus dados pessoais</li>
              <li>Corrigir dados incompletos ou desatualizados</li>
              <li>Solicitar a exclusão de dados</li>
              <li>Revogar o consentimento a qualquer momento</li>
            </ul>

            <h3>4. Compartilhamento de Dados</h3>
            <p>
              Os dados coletados são compartilhados apenas com:
            </p>
            <ul>
              <li>Professores responsáveis pela turma do aluno</li>
              <li>Administradores da escola</li>
              <li>Coordenadores educacionais autorizados</li>
            </ul>
            <p>
              <strong>Não</strong> compartilhamos dados com terceiros para fins comerciais.
            </p>

            <h3>5. Autorização do Responsável</h3>
            <p>
              Para alunos menores de idade, é necessária a autorização expressa do responsável legal
              para a utilização do aplicativo e coleta de dados.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-start space-x-3">
              <Checkbox
                id="accept"
                checked={accepted}
                onCheckedChange={(checked) => setAccepted(checked as boolean)}
              />
              <Label htmlFor="accept" className="text-sm leading-relaxed cursor-pointer">
                Eu li e aceito os termos de uso e autorizo a coleta e processamento de dados
                conforme descrito acima. Estou ciente dos meus direitos e de como exercê-los.
              </Label>
            </div>

            <div className="flex gap-3">
              <Button onClick={handleAccept} disabled={!accepted}>
                Aceitar e Continuar
              </Button>
              <Button variant="outline" onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Baixar PDF
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contato para Exercício de Direitos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Para exercer qualquer dos seus direitos ou tirar dúvidas sobre privacidade,
              entre em contato através do email: <strong>privacidade@alfabetizacao.com</strong>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
