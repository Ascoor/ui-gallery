import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { KPICard } from '@/components/shared/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ticketData = [
  { day: 'Mon', open: 45, resolved: 38, pending: 12 },
  { day: 'Tue', open: 52, resolved: 45, pending: 15 },
  { day: 'Wed', open: 48, resolved: 42, pending: 13 },
  { day: 'Thu', open: 55, resolved: 48, pending: 18 },
  { day: 'Fri', open: 60, resolved: 52, pending: 20 },
  { day: 'Sat', open: 35, resolved: 30, pending: 8 },
  { day: 'Sun', open: 28, resolved: 25, pending: 6 },
];

const tickets = [
  { id: 'TKT-1245', subject: 'Unable to login', priority: 'High', status: 'Open', time: '2h ago' },
  { id: 'TKT-1246', subject: 'Password reset issue', priority: 'Medium', status: 'In Progress', time: '4h ago' },
  { id: 'TKT-1247', subject: 'Feature request', priority: 'Low', status: 'Open', time: '5h ago' },
  { id: 'TKT-1248', subject: 'System error', priority: 'High', status: 'Resolved', time: '6h ago' },
  { id: 'TKT-1249', subject: 'Account access', priority: 'Medium', status: 'In Progress', time: '8h ago' },
];

export default function Dashboard20() {
  const { t } = useTranslation();

  return (
    <div className="dashboard-20 min-h-screen bg-background">
      <DashboardSidebar theme="ocean" />
      
      <div className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold">{t('itHelpdesk')}</h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Open Tickets"
              value="323"
              change={-12.5}
              icon={AlertCircle}
              trend="down"
            />
            <KPICard
              title="Resolved Today"
              value="280"
              change={18.3}
              icon={CheckCircle}
              trend="up"
            />
            <KPICard
              title="Avg Response"
              value="2.4h"
              change={-22.1}
              icon={Clock}
              trend="down"
            />
            <KPICard
              title="SLA Compliance"
              value="94.5%"
              change={5.2}
              icon={TrendingUp}
              trend="up"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Ticket Volume</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={ticketData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="open" stroke="hsl(var(--dashboard-20-primary))" strokeWidth={2} />
                    <Line type="monotone" dataKey="resolved" stroke="hsl(var(--dashboard-20-accent))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Daily Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={ticketData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="open" fill="hsl(var(--dashboard-20-primary))" />
                    <Bar dataKey="resolved" fill="hsl(var(--dashboard-20-secondary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Ticket List */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Tickets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {tickets.map((ticket) => (
                  <div key={ticket.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{ticket.id}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            ticket.priority === 'High' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                            ticket.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                            'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                          }`}>
                            {ticket.priority}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{ticket.subject}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        ticket.status === 'Resolved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                        ticket.status === 'In Progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                      }`}>
                        {ticket.status}
                      </span>
                      <p className="text-xs text-muted-foreground mt-1">{ticket.time}</p>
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
