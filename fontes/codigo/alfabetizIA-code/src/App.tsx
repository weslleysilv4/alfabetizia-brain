import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { NarrationProvider } from "@/contexts/NarrationContext";
import StudentHome from "./pages/StudentHome";
import Activities from "./pages/Activities";
import WordPractice from "./pages/WordPractice";
import Progress from "./pages/Progress";
import Settings from "./pages/Settings";
import Help from "./pages/Help";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";
import TeacherLayout from "./pages/teacher/TeacherLayout";
import ClassDashboard from "./pages/teacher/ClassDashboard";
import StudentDetail from "./pages/teacher/StudentDetail";
import Reports from "./pages/teacher/Reports";
import AdminLayout from "./pages/admin/AdminLayout";
import Classes from "./pages/admin/Classes";
import Teachers from "./pages/admin/Teachers";
import Students from "./pages/admin/Students";
import AdminSettings from "./pages/admin/AdminSettings";
import CoordinatorDashboard from "./pages/coordinator/Dashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <NarrationProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Routes>
            <Route path="/" element={<StudentHome />} />
          <Route path="/atividades" element={<Activities />} />
          <Route path="/palavra/:theme" element={<WordPractice />} />
          <Route path="/progresso" element={<Progress />} />
          <Route path="/configuracoes" element={<Settings />} />
          <Route path="/ajuda" element={<Help />} />
          <Route path="/termos" element={<Terms />} />
          
          <Route path="/professor" element={<TeacherLayout />}>
            <Route path="turma" element={<ClassDashboard />} />
            <Route path="aluno/:id" element={<StudentDetail />} />
            <Route path="relatorios" element={<Reports />} />
          </Route>
          
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="turmas" element={<Classes />} />
            <Route path="professores" element={<Teachers />} />
            <Route path="alunos" element={<Students />} />
            <Route path="config" element={<AdminSettings />} />
          </Route>
          
          <Route path="/coordenador/dashboard" element={<CoordinatorDashboard />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
    </NarrationProvider>
  </QueryClientProvider>
);

export default App;
