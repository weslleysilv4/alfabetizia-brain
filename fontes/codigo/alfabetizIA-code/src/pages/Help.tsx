import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Help() {
  const navigate = useNavigate();

  const faqAluno = [
    {
      q: 'Como eu gravo minha voz?',
      a: 'Clique no botão "Falar Agora" e diga a palavra que aparece na tela. Quando terminar, o Dino vai te dar um feedback!',
    },
    {
      q: 'Como eu ganho estrelas?',
      a: 'Você ganha estrelas quando pronuncia as palavras corretamente. Quanto melhor você falar, mais estrelas ganha!',
    },
    {
      q: 'O que são os níveis?',
      a: 'Conforme você pratica mais palavras, você sobe de nível: Explorador, Leitor Júnior e Mestre das Palavras!',
    },
  ];

  const faqProfessor = [
    {
      q: 'Como acompanho o progresso dos alunos?',
      a: 'No painel "Minha Turma" você vê todos os alunos com suas métricas de fluência, pronúncia e precisão.',
    },
    {
      q: 'Como exporto relatórios?',
      a: 'Na página de Relatórios, clique em "Exportar" e escolha entre CSV ou PDF para baixar os dados.',
    },
    {
      q: 'Posso ouvir as gravações dos alunos?',
      a: 'Sim! Clique em qualquer aluno e vá na aba "Gravações" para ouvir todas as práticas.',
    },
  ];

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
          <h1 className="text-4xl font-bold">Ajuda e Treinamento</h1>
        </div>

        <Tabs defaultValue="aluno">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="aluno">Aluno</TabsTrigger>
            <TabsTrigger value="professor">Professor</TabsTrigger>
            <TabsTrigger value="admin">Admin</TabsTrigger>
          </TabsList>

          <TabsContent value="aluno" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Guia Rápido - Aluno</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">Vídeo Tutorial (3 min)</p>
                </div>
                <ol className="list-decimal list-inside space-y-2 text-sm">
                  <li>Clique em "Começar Atividade" na tela inicial</li>
                  <li>Escolha um tema (Frutas, Animais, etc.)</li>
                  <li>Ouça o Dino falar a palavra</li>
                  <li>Clique em "Falar Agora" e repita a palavra</li>
                  <li>Veja seu feedback e ganhe estrelas!</li>
                </ol>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Perguntas Frequentes</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible>
                  {faqAluno.map((item, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger>{item.q}</AccordionTrigger>
                      <AccordionContent>{item.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="professor" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Guia Rápido - Professor</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">Vídeo Tutorial (3 min)</p>
                </div>
                <ol className="list-decimal list-inside space-y-2 text-sm">
                  <li>Acesse o painel "Minha Turma"</li>
                  <li>Visualize as métricas de todos os alunos</li>
                  <li>Clique em um aluno para ver detalhes</li>
                  <li>Ouça gravações e adicione notas</li>
                  <li>Exporte relatórios quando necessário</li>
                </ol>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Perguntas Frequentes</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible>
                  {faqProfessor.map((item, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger>{item.q}</AccordionTrigger>
                      <AccordionContent>{item.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="admin" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Guia Rápido - Administrador</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Documentação completa para administradores em breve.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card>
          <CardHeader>
            <CardTitle>Precisa de mais ajuda?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Entre em contato com o suporte através do email: suporte@alfabetizacao.com
            </p>
            <Button variant="outline">Enviar Email</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
