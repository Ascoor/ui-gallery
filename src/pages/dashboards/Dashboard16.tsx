import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { KPICard } from '@/components/shared/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Users, Target, DollarSign } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const campaignData = [
  { month: 'Jan', spend: 12000, conversions: 450, roas: 4.2 },
  { month: 'Feb', spend: 15000, conversions: 580, roas: 4.5 },
  { month: 'Mar', spend: 18000, conversions: 720, roas: 4.8 },
  { month: 'Apr', spend: 16000, conversions: 650, roas: 4.6 },
  { month: 'May', spend: 20000, conversions: 850, roas: 5.1 },
  { month: 'Jun', spend: 22000, conversions: 920, roas: 5.3 },
];

const channels = [
  { name: 'Google Ads', spend: 8500, conversions: 340, cpa: 25 },
  { name: 'Facebook', spend: 6200, conversions: 280, cpa: 22 },
  { name: 'Instagram', spend: 4800, conversions: 220, cpa: 21.8 },
  { name: 'LinkedIn', spend: 2500, conversions: 80, cpa: 31.2 },
];

export default function Dashboard16() {
  const { t } = useTranslation();

  return (
    <div className="dashboard-16 min-h-screen bg-background">
      <DashboardSidebar theme="sunset" />
      
      <div className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold text-red-600 dark:text-red-400">
              {t('marketingCampaigns')}
            </h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Total Spend"
              value="$103K"
              change={18.5}
              icon={DollarSign}
              trend="up"
            />
            <KPICard
              title="Conversions"
              value="4,460"
              change={25.3}
              icon={Target}
              trend="up"
            />
            <KPICard
              title="Avg ROAS"
              value="4.75x"
              change={12.8}
              icon={TrendingUp}
              trend="up"
            />
            <KPICard
              title="Reach"
              value="2.8M"
              change={32.1}
              icon={Users}
              trend="up"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Campaign Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={campaignData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Line yAxisId="left" type="monotone" dataKey="conversions" stroke="hsl(var(--dashboard-16-primary))" strokeWidth={2} />
                    <Line yAxisId="right" type="monotone" dataKey="roas" stroke="hsl(var(--dashboard-16-accent))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Channel Conversions</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={channels}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="conversions" fill="hsl(var(--dashboard-16-primary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Channel Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Channel Performance Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {channels.map((channel) => (
                  <div key={channel.name} className="p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-lg">{channel.name}</h4>
                      <span className="text-sm font-medium text-red-600 dark:text-red-400">
                        CPA: ${channel.cpa}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Ad Spend</p>
                        <p className="text-xl font-bold">${channel.spend.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Conversions</p>
                        <p className="text-xl font-bold">{channel.conversions}</p>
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
