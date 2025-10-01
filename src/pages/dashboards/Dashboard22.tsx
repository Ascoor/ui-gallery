import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { KPICard } from '@/components/shared/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Factory, AlertTriangle, TrendingUp, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Progress } from '@/components/ui/progress';

const productionData = [
  { week: 'W1', produced: 2850, target: 3000, defects: 45 },
  { week: 'W2', produced: 2920, target: 3000, defects: 38 },
  { week: 'W3', produced: 3050, target: 3000, defects: 42 },
  { week: 'W4', produced: 2980, target: 3000, defects: 35 },
];

const machines = [
  { id: 'M-001', name: 'Assembly Line 1', efficiency: 94, status: 'Running' },
  { id: 'M-002', name: 'Assembly Line 2', efficiency: 88, status: 'Running' },
  { id: 'M-003', name: 'Quality Check', efficiency: 96, status: 'Running' },
  { id: 'M-004', name: 'Packaging', efficiency: 72, status: 'Maintenance' },
];

export default function Dashboard22() {
  const { t } = useTranslation();

  return (
    <div className="dashboard-22 min-h-screen bg-background">
      <DashboardSidebar theme="sunset" />
      
      <div className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold">{t('manufacturing')}</h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Units Produced"
              value="11,800"
              change={8.5}
              icon={Factory}
              trend="up"
            />
            <KPICard
              title="Efficiency"
              value="92.5%"
              change={3.2}
              icon={TrendingUp}
              trend="up"
            />
            <KPICard
              title="Quality Rate"
              value="98.6%"
              change={1.5}
              icon={CheckCircle}
              trend="up"
            />
            <KPICard
              title="Defects"
              value="160"
              change={-12.3}
              icon={AlertTriangle}
              trend="down"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Production vs Target</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={productionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="produced" fill="hsl(var(--dashboard-22-primary))" />
                    <Bar dataKey="target" fill="hsl(var(--dashboard-22-secondary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Defect Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={productionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="defects" stroke="hsl(var(--destructive))" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Machine Status */}
          <Card>
            <CardHeader>
              <CardTitle>Machine Efficiency</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {machines.map((machine) => (
                  <div key={machine.id} className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{machine.name}</h4>
                        <p className="text-sm text-muted-foreground">{machine.id}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        machine.status === 'Running' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                      }`}>
                        {machine.status}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span>Efficiency</span>
                        <span className="font-medium">{machine.efficiency}%</span>
                      </div>
                      <Progress value={machine.efficiency} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
