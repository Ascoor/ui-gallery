import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { KPICard } from '@/components/shared/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingBag, Truck, Star, DollarSign } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const orderData = [
  { day: 'Mon', orders: 245, revenue: 4850, avgTime: 28 },
  { day: 'Tue', orders: 280, revenue: 5620, avgTime: 26 },
  { day: 'Wed', orders: 310, revenue: 6180, avgTime: 25 },
  { day: 'Thu', orders: 295, revenue: 5880, avgTime: 27 },
  { day: 'Fri', orders: 385, revenue: 7720, avgTime: 24 },
  { day: 'Sat', orders: 450, revenue: 9020, avgTime: 22 },
  { day: 'Sun', orders: 420, revenue: 8380, avgTime: 23 },
];

const restaurants = [
  { name: 'Pizza Palace', orders: 156, rating: 4.8, revenue: 3120 },
  { name: 'Burger Heaven', orders: 142, rating: 4.6, revenue: 2850 },
  { name: 'Sushi Master', orders: 128, rating: 4.9, revenue: 3840 },
  { name: 'Taco Fiesta', orders: 118, rating: 4.5, revenue: 2360 },
  { name: 'Pasta Paradise', orders: 105, rating: 4.7, revenue: 2625 },
];

export default function Dashboard19() {
  const { t } = useTranslation();

  return (
    <div className="dashboard-19 min-h-screen bg-background">
      <DashboardSidebar theme="sunset" />
      
      <div className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold">{t('foodDelivery')}</h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Total Orders"
              value="2,385"
              change={32.5}
              icon={ShoppingBag}
              trend="up"
            />
            <KPICard
              title="Active Deliveries"
              value="48"
              change={12.3}
              icon={Truck}
              trend="up"
            />
            <KPICard
              title="Avg Rating"
              value="4.7"
              change={3.2}
              icon={Star}
              trend="up"
            />
            <KPICard
              title="Total Revenue"
              value="$47.6K"
              change={28.7}
              icon={DollarSign}
              trend="up"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Daily Orders & Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={orderData}>
                    <defs>
                      <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--dashboard-19-primary))" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(var(--dashboard-19-primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="orders" stroke="hsl(var(--dashboard-19-primary))" fillOpacity={1} fill="url(#colorOrders)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Avg Delivery Time (min)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={orderData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="avgTime" fill="hsl(var(--dashboard-19-secondary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Top Restaurants */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Restaurants</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {restaurants.map((restaurant, index) => (
                  <div key={restaurant.name} className="flex items-center justify-between p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-brown-600 flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold">{restaurant.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                          <span className="text-sm font-medium">{restaurant.rating}</span>
                          <span className="text-sm text-muted-foreground">• {restaurant.orders} orders</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                        ${restaurant.revenue}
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
