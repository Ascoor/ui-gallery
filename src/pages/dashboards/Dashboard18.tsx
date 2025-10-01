import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { KPICard } from '@/components/shared/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plane, Hotel, MapPin, DollarSign } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const bookingData = [
  { month: 'Jan', flights: 450, hotels: 380, packages: 120 },
  { month: 'Feb', flights: 520, hotels: 420, packages: 145 },
  { month: 'Mar', flights: 680, hotels: 550, packages: 180 },
  { month: 'Apr', flights: 750, hotels: 620, packages: 210 },
  { month: 'May', flights: 820, hotels: 680, packages: 240 },
  { month: 'Jun', flights: 950, hotels: 780, packages: 290 },
];

const destinations = [
  { city: 'Paris', bookings: 1250, revenue: 285000 },
  { city: 'Tokyo', bookings: 980, revenue: 245000 },
  { city: 'New York', bookings: 1450, revenue: 320000 },
  { city: 'Dubai', bookings: 850, revenue: 198000 },
  { city: 'London', bookings: 1120, revenue: 265000 },
];

export default function Dashboard18() {
  const { t } = useTranslation();

  return (
    <div className="dashboard-18 min-h-screen bg-background">
      <DashboardSidebar theme="sunset" />
      
      <div className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold">{t('travel')}</h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Total Bookings"
              value="7,520"
              change={28.5}
              icon={Plane}
              trend="up"
            />
            <KPICard
              title="Hotels Booked"
              value="4,430"
              change={22.3}
              icon={Hotel}
              trend="up"
            />
            <KPICard
              title="Destinations"
              value="156"
              change={8.7}
              icon={MapPin}
              trend="up"
            />
            <KPICard
              title="Total Revenue"
              value="$1.3M"
              change={35.2}
              icon={DollarSign}
              trend="up"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Booking Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={bookingData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="flights" stroke="hsl(var(--dashboard-18-primary))" strokeWidth={2} />
                    <Line type="monotone" dataKey="hotels" stroke="hsl(var(--dashboard-18-secondary))" strokeWidth={2} />
                    <Line type="monotone" dataKey="packages" stroke="hsl(var(--dashboard-18-accent))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Bookings by Type</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={bookingData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="flights" fill="hsl(var(--dashboard-18-primary))" />
                    <Bar dataKey="hotels" fill="hsl(var(--dashboard-18-secondary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Top Destinations */}
          <Card>
            <CardHeader>
              <CardTitle>Top Destinations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {destinations.map((dest, index) => (
                  <div key={dest.city} className="flex items-center justify-between p-4 bg-gradient-to-r from-turquoise-50 to-beige-50 dark:from-turquoise-950/20 dark:to-beige-950/20 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-turquoise-400 to-beige-400 flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">{dest.city}</h4>
                        <p className="text-sm text-muted-foreground">{dest.bookings} bookings</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-turquoise-600 dark:text-turquoise-400">
                        ${(dest.revenue / 1000).toFixed(0)}K
                      </p>
                      <p className="text-xs text-muted-foreground">Revenue</p>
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
