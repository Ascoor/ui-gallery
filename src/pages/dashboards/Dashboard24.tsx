import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { KPICard } from '@/components/shared/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, AlertTriangle, Lock, Activity } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const threatData = [
  { hour: '00:00', threats: 12, blocked: 11, critical: 1 },
  { hour: '04:00', threats: 8, blocked: 8, critical: 0 },
  { hour: '08:00', threats: 25, blocked: 23, critical: 2 },
  { hour: '12:00', threats: 35, blocked: 32, critical: 3 },
  { hour: '16:00', threats: 42, blocked: 38, critical: 4 },
  { hour: '20:00', threats: 28, blocked: 26, critical: 2 },
];

const alerts = [
  { type: 'DDoS Attack', severity: 'Critical', time: '5 min ago', status: 'Active' },
  { type: 'Port Scan', severity: 'High', time: '12 min ago', status: 'Blocked' },
  { type: 'Malware Detected', severity: 'Critical', time: '18 min ago', status: 'Quarantined' },
  { type: 'Brute Force', severity: 'Medium', time: '25 min ago', status: 'Blocked' },
  { type: 'SQL Injection', severity: 'High', time: '32 min ago', status: 'Blocked' },
];

export default function Dashboard24() {
  const { t } = useTranslation();

  return (
    <div className="dashboard-24 min-h-screen bg-background">
      <DashboardSidebar theme="ocean" />
      
      <div className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold text-red-500">{t('cybersecurity')}</h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Threats Detected"
              value="150"
              change={-25.5}
              icon={Shield}
              trend="down"
            />
            <KPICard
              title="Active Alerts"
              value="12"
              change={-18.3}
              icon={AlertTriangle}
              trend="down"
            />
            <KPICard
              title="Firewall Status"
              value="98.9%"
              change={0.5}
              icon={Lock}
              trend="up"
            />
            <KPICard
              title="System Health"
              value="96.2%"
              change={2.1}
              icon={Activity}
              trend="up"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-black/50 border-red-500/20">
              <CardHeader>
                <CardTitle className="text-red-400">Threat Activity (24h)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={threatData}>
                    <defs>
                      <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--dashboard-24-primary))" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(var(--dashboard-24-primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="hour" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #ff0000' }} />
                    <Legend />
                    <Area type="monotone" dataKey="threats" stroke="hsl(var(--dashboard-24-primary))" fillOpacity={1} fill="url(#colorThreats)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-black/50 border-red-500/20">
              <CardHeader>
                <CardTitle className="text-red-400">Threats vs Blocked</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={threatData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="hour" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #ff0000' }} />
                    <Legend />
                    <Line type="monotone" dataKey="threats" stroke="hsl(var(--dashboard-24-primary))" strokeWidth={2} />
                    <Line type="monotone" dataKey="blocked" stroke="hsl(var(--dashboard-24-accent))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Alert List */}
          <Card className="bg-black/50 border-red-500/20">
            <CardHeader>
              <CardTitle className="text-red-400">Recent Security Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.map((alert, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-red-500/5 border border-red-500/20 rounded-lg hover:bg-red-500/10 transition-colors">
                    <div className="flex items-center gap-4">
                      <AlertTriangle className={`h-6 w-6 ${
                        alert.severity === 'Critical' ? 'text-red-500' :
                        alert.severity === 'High' ? 'text-orange-500' :
                        'text-yellow-500'
                      }`} />
                      <div>
                        <h4 className="font-semibold text-red-400">{alert.type}</h4>
                        <p className="text-sm text-muted-foreground">{alert.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        alert.severity === 'Critical' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                        alert.severity === 'High' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' :
                        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                      }`}>
                        {alert.severity}
                      </span>
                      <p className="text-xs text-muted-foreground mt-1">{alert.status}</p>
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
