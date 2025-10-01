import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { KPICard } from '@/components/shared/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Users, TrendingUp, RefreshCw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const revenueData = [
  { month: 'Jan', mrr: 45000, arr: 540000, churn: 2.5 },
  { month: 'Feb', mrr: 48000, arr: 576000, churn: 2.3 },
  { month: 'Mar', mrr: 52000, arr: 624000, churn: 2.1 },
  { month: 'Apr', mrr: 55000, arr: 660000, churn: 1.9 },
  { month: 'May', mrr: 59000, arr: 708000, churn: 1.8 },
  { month: 'Jun', mrr: 63000, arr: 756000, churn: 1.6 },
];

const subscriptions = [
  { plan: 'Basic', users: 1250, revenue: 12500, color: 'hsl(200, 90%, 55%)' },
  { plan: 'Pro', users: 850, revenue: 42500, color: 'hsl(200, 10%, 40%)' },
  { plan: 'Enterprise', users: 150, revenue: 45000, color: 'hsl(200, 80%, 70%)' },
];

export default function Dashboard14() {
  const { t } = useTranslation();

  return (
    <div className="dashboard-14 min-h-screen bg-background">
      <DashboardSidebar theme="ocean" />
      
      <div className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold">{t('saas')}</h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="MRR"
              value="$63K"
              change={18.5}
              icon={DollarSign}
              trend="up"
            />
            <KPICard
              title="Total Subscribers"
              value="2,250"
              change={12.3}
              icon={Users}
              trend="up"
            />
            <KPICard
              title="ARR Growth"
              value="40.2%"
              change={5.7}
              icon={TrendingUp}
              trend="up"
            />
            <KPICard
              title="Churn Rate"
              value="1.6%"
              change={-35.2}
              icon={RefreshCw}
              trend="down"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Recurring Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorMRR" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--dashboard-14-primary))" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(var(--dashboard-14-primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="mrr" stroke="hsl(var(--dashboard-14-primary))" fillOpacity={1} fill="url(#colorMRR)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Churn Rate Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="churn" stroke="hsl(var(--dashboard-14-accent))" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Subscription Plans */}
          <Card>
            <CardHeader>
              <CardTitle>Subscription Plans Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {subscriptions.map((sub) => (
                  <div key={sub.plan} className="p-6 rounded-lg border-2 border-border hover:border-primary transition-colors">
                    <h3 className="text-2xl font-bold mb-4" style={{ color: sub.color }}>{sub.plan}</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Active Users</p>
                        <p className="text-3xl font-bold">{sub.users.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                        <p className="text-2xl font-semibold">${sub.revenue.toLocaleString()}</p>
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
