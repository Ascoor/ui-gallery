import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';
import { ArrowRight, Clock3, Truck, Waypoints, Zap } from 'lucide-react';

const fleetSummary = [
  { label: 'On-time rate', value: '96.8%', tone: 'text-emerald-500', badge: '↑ 2.3%' },
  { label: 'Vehicles deployed', value: '48', tone: 'text-sky-500', badge: '12 in reserve' },
  { label: 'Avg. delivery time', value: '2.4 h', tone: 'text-amber-500', badge: '↓ 8 mins' },
];

const routeStatus = [
  { id: 'DXB → RUH', eta: '45m', progress: 82, state: 'On schedule' },
  { id: 'JED → DOH', eta: '1h 35m', progress: 54, state: 'Traffic delay' },
  { id: 'CAI → DMM', eta: '2h 12m', progress: 33, state: 'In customs' },
  { id: 'ADH → AUH', eta: 'Completed', progress: 100, state: 'Delivered' },
];

const warehouseCapacity = [
  { name: 'Riyadh hub', capacity: 78 },
  { name: 'Jeddah hub', capacity: 64 },
  { name: 'Dubai hub', capacity: 92 },
  { name: 'Doha hub', capacity: 55 },
];

const liveAlerts = [
  { title: 'Temperature variance', detail: 'Reefer container #23 +3°C above target', tone: 'bg-amber-500/10 text-amber-600 dark:text-amber-300' },
  { title: 'Customs clearance', detail: 'Shipment DMM-882 awaiting documentation', tone: 'bg-blue-500/10 text-blue-600 dark:text-blue-300' },
];

export default function Dashboard11() {
  const { t } = useTranslation();
  const { direction } = useAppContext();
  const isRTL = direction === 'rtl';

  return (
    <div className="dashboard-11 flex min-h-screen bg-background">
      <DashboardSidebar theme="forest" />

      <main className="relative flex-1 overflow-x-hidden bg-gradient-to-br from-emerald-600/5 via-background to-sky-500/5">
        <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur-xl">
          <div className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <Badge variant="secondary" className="w-fit rounded-full px-3 py-1 text-xs uppercase tracking-[0.3em]">
                {t('logistics')}
              </Badge>
              <h1 className="text-2xl font-semibold sm:text-3xl">
                {direction === 'rtl' ? 'مركز عمليات الأسطول' : 'Fleet Control Center'}
              </h1>
              <p className="text-sm text-muted-foreground">
                {direction === 'rtl'
                  ? 'راقب أداء الشحنات والقدرة الاستيعابية في الوقت الفعلي عبر شبكتك.'
                  : 'Monitor live shipments, fleet status, and warehouse capacity across the network.'}
              </p>
            </div>
            <Button variant="outline" size="sm" className="rounded-full">
              <Waypoints className="h-4 w-4" />
              <span className={cn('ml-2 text-sm font-medium', isRTL && 'ml-0 mr-2')}>
                {direction === 'rtl' ? 'لوحة الطريق الرئيسية' : 'Master route board'}
              </span>
            </Button>
          </div>
        </header>

        <section className="space-y-8 px-6 py-8">
          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-8 overflow-hidden border-none bg-gradient-to-br from-emerald-500/10 via-background to-sky-500/10">
              <CardHeader className="border-b border-border/60">
                <CardTitle className="flex items-center justify-between text-base">
                  <span>{direction === 'rtl' ? 'خريطة الأسطول المباشرة' : 'Live fleet map'}</span>
                  <span className="text-xs font-medium text-muted-foreground">
                    {direction === 'rtl' ? 'آخر تحديث قبل 24 ثانية' : 'Updated 24 seconds ago'}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
                <div className="relative h-72 overflow-hidden rounded-2xl border border-border/60 bg-slate-950/70">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(94,234,212,0.2),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.2),transparent_55%)]" />
                  <div className="absolute inset-3 rounded-2xl border border-white/10 bg-slate-900/80 p-4">
                    <div className="grid h-full grid-cols-12 gap-2 text-xs text-white/70">
                      {Array.from({ length: 4 }).map((_, column) => (
                        <div key={column} className="col-span-3 flex flex-col justify-between">
                          {Array.from({ length: 3 }).map((__, index) => (
                            <span
                              key={`${column}-${index}`}
                              className="h-2 w-20 rounded-full bg-white/10"
                              style={{ opacity: 0.4 + index * 0.15 }}
                            />
                          ))}
                          <span className="mt-auto inline-flex w-fit items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-[0.6rem] text-emerald-200">
                            <Truck className="h-3 w-3" /> {direction === 'rtl' ? 'مسار' : 'Route'} {column + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-100">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    {direction === 'rtl' ? 'مستشعرات فعالة' : 'Active sensors: 284'}
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  {routeStatus.map((route) => (
                    <div key={route.id} className="rounded-2xl border border-border/40 bg-background/70 p-3 shadow-sm">
                      <div className="flex items-center justify-between text-sm font-semibold">
                        <span>{route.id}</span>
                        <span className="text-xs text-muted-foreground">{route.eta}</span>
                      </div>
                      <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock3 className="h-3 w-3" />
                        <span>{route.state}</span>
                      </div>
                      <div className="mt-3 h-1.5 w-full rounded-full bg-muted/50">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-500"
                          style={{ width: `${route.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-6 lg:col-span-4">
              <Card className="border-none bg-background/80 shadow-lg shadow-emerald-500/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Zap className="h-4 w-4 text-emerald-500" />
                    {direction === 'rtl' ? 'أداء الأسطول' : 'Fleet performance'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  {fleetSummary.map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{item.label}</p>
                        <p className={cn('mt-1 text-lg font-semibold', item.tone)}>{item.value}</p>
                      </div>
                      <span className="rounded-full bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground">
                        {item.badge}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-none bg-background/80">
                <CardHeader>
                  <CardTitle className="text-base">
                    {direction === 'rtl' ? 'سعة المخازن' : 'Warehouse capacity'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {warehouseCapacity.map((item) => (
                    <div key={item.name} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>{item.name}</span>
                        <span className="text-xs text-muted-foreground">{item.capacity}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted/40">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500"
                          style={{ width: `${item.capacity}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <Card className="border-none bg-background/80">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Truck className="h-4 w-4 text-sky-500" />
                  {direction === 'rtl' ? 'تنبيهات الرحلات' : 'Route interventions'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {liveAlerts.map((alert, index) => (
                  <div key={alert.title} className={cn('rounded-2xl px-4 py-3', alert.tone)}>
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold">{alert.title}</h4>
                      <span className="text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
                        #{index + 1}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">{alert.detail}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-none bg-background/90">
              <CardHeader>
                <CardTitle className="text-base">
                  {direction === 'rtl' ? 'عمليات سريعة' : 'Quick actions'}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {[direction === 'rtl' ? 'إعادة جدولة التسليم' : 'Reschedule delivery', direction === 'rtl' ? 'رسالة إلى السائقين' : 'Broadcast to drivers', direction === 'rtl' ? 'تجميد المسار' : 'Hold route']
                  .map((action) => (
                    <button
                      key={action}
                      type="button"
                      className="inline-flex items-center justify-between rounded-xl border border-border/60 bg-muted/40 px-4 py-2 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-primary/10"
                    >
                      <span>{action}</span>
                      <ArrowRight className={cn('h-4 w-4 text-primary', isRTL && 'rotate-180')} />
                    </button>
                  ))}
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
