import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { KPICard } from '@/components/shared/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, Flame, Target, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Progress } from '@/components/ui/progress';

const workoutData = [
  { day: 'Mon', calories: 450, minutes: 45, distance: 5.2 },
  { day: 'Tue', calories: 520, minutes: 55, distance: 6.1 },
  { day: 'Wed', calories: 480, minutes: 50, distance: 5.8 },
  { day: 'Thu', calories: 610, minutes: 65, distance: 7.2 },
  { day: 'Fri', calories: 580, minutes: 60, distance: 6.8 },
  { day: 'Sat', calories: 720, minutes: 75, distance: 8.5 },
  { day: 'Sun', calories: 650, minutes: 70, distance: 7.8 },
];

const fitnessMetrics = [
  { metric: 'Strength', value: 85 },
  { metric: 'Cardio', value: 92 },
  { metric: 'Flexibility', value: 78 },
  { metric: 'Endurance', value: 88 },
  { metric: 'Balance', value: 82 },
];

const goals = [
  { name: 'Daily Calories', current: 580, target: 600, unit: 'kcal' },
  { name: 'Weekly Workouts', current: 5, target: 6, unit: 'sessions' },
  { name: 'Monthly Distance', current: 145, target: 200, unit: 'km' },
];

export default function Dashboard15() {
  const { t } = useTranslation();

  return (
    <div className="dashboard-15 min-h-screen bg-background">
      <DashboardSidebar theme="forest" />
      
      <div className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold">{t('fitness')}</h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Total Workouts"
              value="142"
              change={15.3}
              icon={Activity}
              trend="up"
            />
            <KPICard
              title="Calories Burned"
              value="38.5K"
              change={22.1}
              icon={Flame}
              trend="up"
            />
            <KPICard
              title="Distance"
              value="285 km"
              change={18.7}
              icon={Target}
              trend="up"
            />
            <KPICard
              title="Avg Heart Rate"
              value="142 bpm"
              change={-3.2}
              icon={TrendingUp}
              trend="down"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={workoutData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="calories" stroke="hsl(var(--dashboard-15-primary))" strokeWidth={2} />
                    <Line type="monotone" dataKey="minutes" stroke="hsl(var(--dashboard-15-accent))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Fitness Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={fitnessMetrics}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="metric" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar name="Score" dataKey="value" stroke="hsl(var(--dashboard-15-primary))" fill="hsl(var(--dashboard-15-primary))" fillOpacity={0.6} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Goals Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Goals Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {goals.map((goal) => {
                  const progress = (goal.current / goal.target) * 100;
                  return (
                    <div key={goal.name}>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{goal.name}</h4>
                        <span className="text-sm text-muted-foreground">
                          {goal.current} / {goal.target} {goal.unit}
                        </span>
                      </div>
                      <Progress value={progress} className="h-3" />
                      <p className="text-xs text-muted-foreground mt-1">
                        {progress.toFixed(0)}% Complete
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
