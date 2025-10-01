import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { KPICard } from '@/components/shared/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Users, Target, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Progress } from '@/components/ui/progress';

const donationData = [
  { month: 'Jan', amount: 15000, donors: 120 },
  { month: 'Feb', amount: 18000, donors: 145 },
  { month: 'Mar', amount: 22000, donors: 178 },
  { month: 'Apr', amount: 20000, donors: 162 },
  { month: 'May', amount: 25000, donors: 198 },
  { month: 'Jun', amount: 28000, donors: 220 },
];

const projects = [
  { name: 'Clean Water', raised: 85000, goal: 100000, beneficiaries: 2500 },
  { name: 'Education', raised: 62000, goal: 80000, beneficiaries: 1200 },
  { name: 'Healthcare', raised: 48000, goal: 60000, beneficiaries: 1800 },
];

export default function Dashboard17() {
  const { t } = useTranslation();

  return (
    <div className="dashboard-17 min-h-screen bg-background">
      <DashboardSidebar theme="royal" />
      
      <div className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold">{t('ngo')}</h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Total Donations"
              value="$128K"
              change={24.5}
              icon={Heart}
              trend="up"
            />
            <KPICard
              title="Active Donors"
              value="1,023"
              change={18.2}
              icon={Users}
              trend="up"
            />
            <KPICard
              title="Projects"
              value="12"
              change={8.3}
              icon={Target}
              trend="up"
            />
            <KPICard
              title="Impact Score"
              value="92%"
              change={5.7}
              icon={TrendingUp}
              trend="up"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Donations</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={donationData}>
                    <defs>
                      <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--dashboard-17-primary))" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(var(--dashboard-17-primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="amount" stroke="hsl(var(--dashboard-17-primary))" fillOpacity={1} fill="url(#colorAmount)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Donor Growth</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={donationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="donors" fill="hsl(var(--dashboard-17-secondary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Projects */}
          <Card>
            <CardHeader>
              <CardTitle>Active Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {projects.map((project) => {
                  const progress = (project.raised / project.goal) * 100;
                  return (
                    <div key={project.name} className="p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-lg">{project.name}</h4>
                        <span className="text-sm text-muted-foreground">
                          {project.beneficiaries.toLocaleString()} beneficiaries
                        </span>
                      </div>
                      <div className="mb-2">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="font-medium">${project.raised.toLocaleString()} raised</span>
                          <span className="text-muted-foreground">Goal: ${project.goal.toLocaleString()}</span>
                        </div>
                        <Progress value={progress} className="h-3" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        {progress.toFixed(0)}% funded
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
