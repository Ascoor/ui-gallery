import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { KPICard } from '@/components/shared/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building, Users, FileText, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const serviceData = [
  { month: 'Jan', requests: 450, completed: 420, pending: 30 },
  { month: 'Feb', requests: 480, completed: 465, pending: 15 },
  { month: 'Mar', requests: 520, completed: 495, pending: 25 },
  { month: 'Apr', requests: 490, completed: 475, pending: 15 },
  { month: 'May', requests: 550, completed: 530, pending: 20 },
  { month: 'Jun', requests: 580, completed: 565, pending: 15 },
];

const departments = [
  { name: 'Public Works', requests: 1250, satisfaction: 4.2 },
  { name: 'Transportation', requests: 980, satisfaction: 4.5 },
  { name: 'Health Services', requests: 1450, satisfaction: 4.7 },
  { name: 'Education', requests: 850, satisfaction: 4.3 },
];

export default function Dashboard23() {
  const { t } = useTranslation();

  return (
    <div className="dashboard-23 min-h-screen bg-background">
      <DashboardSidebar theme="ocean" />
      
      <div className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold">{t('government')}</h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Departments"
              value="24"
              change={4.2}
              icon={Building}
              trend="up"
            />
            <KPICard
              title="Citizens Served"
              value="15.2K"
              change={12.5}
              icon={Users}
              trend="up"
            />
            <KPICard
              title="Service Requests"
              value="3,070"
              change={8.3}
              icon={FileText}
              trend="up"
            />
            <KPICard
              title="Completion Rate"
              value="97.4%"
              change={3.2}
              icon={CheckCircle}
              trend="up"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Service Requests Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={serviceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="requests" stroke="hsl(var(--dashboard-23-primary))" strokeWidth={2} />
                    <Line type="monotone" dataKey="completed" stroke="hsl(var(--dashboard-23-accent))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Completion Status</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={serviceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="completed" fill="hsl(var(--dashboard-23-primary))" />
                    <Bar dataKey="pending" fill="hsl(var(--dashboard-23-secondary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Department Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Department Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departments.map((dept) => (
                  <div key={dept.name} className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-lg">{dept.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {dept.requests.toLocaleString()} requests processed
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {dept.satisfaction}
                        </div>
                        <p className="text-xs text-muted-foreground">Satisfaction</p>
                      </div>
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
