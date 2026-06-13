import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface SchoolData {
  name: string;
  fluencia: number;
  pronuncia: number;
  precisao: number;
  alunos: number;
}

interface SchoolComparisonChartProps {
  data: SchoolData[];
}

export const SchoolComparisonChart = ({ data }: SchoolComparisonChartProps) => {
  const chartData = data.map((school) => ({
    escola: school.name.replace('E.M. ', '').replace('E.E. ', ''),
    Fluência: school.fluencia,
    Pronúncia: school.pronuncia,
    Precisão: school.precisao,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Comparação entre Escolas</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="escola" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Bar dataKey="Fluência" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Pronúncia" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Precisão" fill="#f59e0b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
