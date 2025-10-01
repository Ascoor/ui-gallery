import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { KPICard } from '@/components/shared/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Music, Users, Play, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const streamData = [
  { month: 'Jan', streams: 1250000, revenue: 6250, listeners: 45000 },
  { month: 'Feb', streams: 1480000, revenue: 7400, listeners: 52000 },
  { month: 'Mar', streams: 1620000, revenue: 8100, listeners: 58000 },
  { month: 'Apr', streams: 1850000, revenue: 9250, listeners: 65000 },
  { month: 'May', streams: 2100000, revenue: 10500, listeners: 72000 },
  { month: 'Jun', streams: 2350000, revenue: 11750, listeners: 80000 },
];

const trendingSongs = [
  { title: 'Summer Vibes', artist: 'DJ Echo', streams: 245000, plays: 1850 },
  { title: 'Midnight Dreams', artist: 'Luna Star', streams: 228000, plays: 1720 },
  { title: 'Electric Hearts', artist: 'The Neon', streams: 212000, plays: 1580 },
  { title: 'Ocean Waves', artist: 'Calm Soul', streams: 198000, plays: 1450 },
  { title: 'Urban Jungle', artist: 'City Beats', streams: 185000, plays: 1320 },
];

export default function Dashboard21() {
  const { t } = useTranslation();

  return (
    <div className="dashboard-21 min-h-screen bg-background">
      <DashboardSidebar theme="ocean" />
      
      <div className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold text-green-500">{t('musicStreaming')}</h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Total Streams"
              value="10.9M"
              change={42.5}
              icon={Play}
              trend="up"
            />
            <KPICard
              title="Active Listeners"
              value="372K"
              change={28.3}
              icon={Users}
              trend="up"
            />
            <KPICard
              title="Songs"
              value="12,450"
              change={15.7}
              icon={Music}
              trend="up"
            />
            <KPICard
              title="Revenue"
              value="$53.2K"
              change={38.2}
              icon={TrendingUp}
              trend="up"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-black/50 border-green-500/20">
              <CardHeader>
                <CardTitle className="text-green-400">Streaming Growth</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={streamData}>
                    <defs>
                      <linearGradient id="colorStreams" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--dashboard-21-primary))" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(var(--dashboard-21-primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="month" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #00ff00' }} />
                    <Legend />
                    <Area type="monotone" dataKey="streams" stroke="hsl(var(--dashboard-21-primary))" fillOpacity={1} fill="url(#colorStreams)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-black/50 border-green-500/20">
              <CardHeader>
                <CardTitle className="text-green-400">Listener Growth</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={streamData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="month" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #00ff00' }} />
                    <Legend />
                    <Bar dataKey="listeners" fill="hsl(var(--dashboard-21-accent))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Trending Songs */}
          <Card className="bg-black/50 border-green-500/20">
            <CardHeader>
              <CardTitle className="text-green-400">Trending Now</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trendingSongs.map((song, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-green-500/5 border border-green-500/20 rounded-lg hover:bg-green-500/10 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                        <Music className="h-6 w-6 text-black" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-400">{song.title}</h4>
                        <p className="text-sm text-muted-foreground">{song.artist}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-400">
                        {(song.streams / 1000).toFixed(0)}K
                      </p>
                      <p className="text-xs text-muted-foreground">streams</p>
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
