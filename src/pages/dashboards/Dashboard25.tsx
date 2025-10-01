import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { KPICard } from '@/components/shared/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Palette, Briefcase, Users, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const projectData = [
  { month: 'Jan', completed: 12, active: 8, pending: 5 },
  { month: 'Feb', completed: 15, active: 10, pending: 4 },
  { month: 'Mar', completed: 18, active: 12, pending: 6 },
  { month: 'Apr', completed: 20, active: 14, pending: 5 },
  { month: 'May', completed: 22, active: 16, pending: 7 },
  { month: 'Jun', completed: 25, active: 18, pending: 6 },
];

const serviceData = [
  { name: 'Web Design', value: 35, color: '#ff69b4' },
  { name: 'Branding', value: 25, color: '#98ff98' },
  { name: 'Photography', value: 20, color: '#ffeb3b' },
  { name: 'Illustration', value: 20, color: '#87ceeb' },
];

const clients = [
  { name: 'Tech Corp', projects: 8, satisfaction: 4.9 },
  { name: 'Fashion Brand', projects: 6, satisfaction: 4.8 },
  { name: 'Food Chain', projects: 5, satisfaction: 4.7 },
  { name: 'Travel Agency', projects: 4, satisfaction: 4.6 },
];

export default function Dashboard25() {
  const { t } = useTranslation();

  return (
    <div className="dashboard-25 min-h-screen bg-background">
      <DashboardSidebar theme="rose" />
      
      <div className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-400 via-mint-400 to-yellow-400 bg-clip-text text-transparent">
              {t('creativeStudio')}
            </h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Active Projects"
              value="18"
              change={28.5}
              icon={Palette}
              trend="up"
            />
            <KPICard
              title="Total Clients"
              value="42"
              change={15.3}
              icon={Users}
              trend="up"
            />
            <KPICard
              title="Completed"
              value="112"
              change={22.8}
              icon={Briefcase}
              trend="up"
            />
            <KPICard
              title="Avg Rating"
              value="4.8"
              change={5.2}
              icon={Star}
              trend="up"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Project Status Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={projectData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="completed" fill="hsl(var(--dashboard-25-primary))" />
                    <Bar dataKey="active" fill="hsl(var(--dashboard-25-secondary))" />
                    <Bar dataKey="pending" fill="hsl(var(--dashboard-25-accent))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Services Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={serviceData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {serviceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Client List */}
          <Card>
            <CardHeader>
              <CardTitle>Top Clients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {clients.map((client, index) => (
                  <div key={index} className="p-4 rounded-lg bg-gradient-to-br from-pink-50 via-mint-50 to-yellow-50 dark:from-pink-950/20 dark:via-mint-950/20 dark:to-yellow-950/20">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-lg">{client.name}</h4>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-medium">{client.satisfaction}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {client.projects} projects completed
                    </p>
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
