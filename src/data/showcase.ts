export type LocalizedText = {
  en: string;
  ar: string;
};

const makeText = (en: string, ar: string): LocalizedText => ({ en, ar });

export type DashboardPreview = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  accentClass: string;
  route: string;
  code?: string;
};

export type NavVariant = 'glass' | 'minimal' | 'icons' | 'accent' | 'compact';

export type NavPreview = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  accentClass: string;
  variant: NavVariant;
  route: string;
  code?: string;
};

export type PagePreview = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  accentClass: string;
  route: string;
  code?: string;
};

const dashboardTitlesEn = [
  'Analytics Growth',
  'Corporate Minimal',
  'Dark Mode Pro',
  'E-commerce Pulse',
  'Creative Studio',
  'Healthcare Insights',
  'Marketing Command',
  'Financial Control',
  'Support Operations',
  'Product Delivery',
  'Media Intelligence',
  'Education Platform',
  'Logistics Matrix',
  'Gaming Live Ops',
  'Climate Monitor',
  'Hospitality Pulse',
  'Subscription Revenue',
  'Cyber Security HQ',
  'Talent Analytics',
  'Energy Grid Ops',
  'Retail Insights',
  'Smart City Console',
  'Innovation Radar',
  'Agency Command',
  'Manufacturing Line',
];

const dashboardTitlesAr = [
  'تحليلات النمو',
  'لوحة مؤسسية بسيطة',
  'الوضع الداكن الاحترافي',
  'نبض التجارة الإلكترونية',
  'استوديو إبداعي',
  'رؤى الرعاية الصحية',
  'قيادة التسويق',
  'التحكم المالي',
  'عمليات الدعم',
  'تسليم المنتج',
  'استخبارات الإعلام',
  'منصة التعليم',
  'مصفوفة الخدمات اللوجستية',
  'تشغيل الألعاب المباشر',
  'مراقبة المناخ',
  'نبض الضيافة',
  'إيرادات الاشتراكات',
  'مركز الأمن السيبراني',
  'تحليلات المواهب',
  'عمليات شبكة الطاقة',
  'رؤى التجزئة',
  'لوحة المدينة الذكية',
  'رادار الابتكار',
  'قيادة الوكالات',
  'خط التصنيع',
];

const dashboardDescriptionsEn = [
  'Vibrant KPIs, weekly trends, and customer health indicators.',
  'Executive overview with revenue splits and team utilization.',
  'Neon-accented ops control with live revenue, timeline, and alerts.',
  'Product spotlight, sales funnel insights, and cart recovery.',
  'Kanban flow, asset approvals, and team status in one hub.',
  'Patient pipeline, occupancy, and triage alerts for healthcare ops.',
  'Campaign health, channel attribution, and creative scoring.',
  'Cash flow, burn analysis, and forecasting for finance teams.',
  'Ticket queues, SLA adherence, and satisfaction scoring.',
  'Roadmap health, release readiness, and squad throughput.',
  'Audience listening, sentiment analysis, and reach efficiency.',
  'Student progress, cohort retention, and engagement scoring.',
  'Fleet utilisation, route efficiency, and on-time metrics.',
  'Live service uptime, promotions, and player support queues.',
  'Temperature anomalies, forecast tracking, and compliance.',
  'Occupancy, guest journeys, and experience sentiment.',
  'MRR, churn cohorts, and customer lifecycle mapping.',
  'Threat monitoring, incident response, and posture scoring.',
  'Hiring funnel, performance heatmaps, and attrition risk.',
  'Generation balance, outage alerts, and maintenance slots.',
  'SKU velocity, store performance, and inventory levels.',
  'Sensor network health, mobility trends, and response time.',
  'R&D pipeline, experiments, and innovation scoring.',
  'Campaign throughput, task load, and client satisfaction.',
  'Production throughput, downtime, and QA traceability.',
];

const dashboardDescriptionsAr = [
  'مؤشرات أداء نابضة، اتجاهات أسبوعية، ومؤشرات صحة العملاء.',
  'نظرة تنفيذية مع تقسيم الإيرادات واستغلال الفرق.',
  'تحكم تشغيلي بإضاءة نيون مع إيرادات مباشرة وجدول زمني وتنبيهات.',
  'تسليط الضوء على المنتجات، وتحليل مسار المبيعات، واستعادة السلة.',
  'كانبان للمهام، واعتمادات الأصول، وحالة الفريق في مكان واحد.',
  'قناة المرضى، الإشغال، وتنبيهات الفرز للرعاية الصحية.',
  'صحة الحملات، نسب القنوات، وتقييم الإبداع.',
  'التدفقات النقدية، تحليل الحرق، والتنبؤ للفِرق المالية.',
  'قوائم التذاكر، الالتزام بمستويات الخدمة، وتقييم الرضا.',
  'صحة خارطة الطريق، جاهزية الإصدارات، وإنتاجية الفرق.',
  'استماع الجمهور، تحليل المشاعر، وكفاءة الوصول.',
  'تقدّم الطلاب، الاحتفاظ بالفصول، وتقييم التفاعل.',
  'استغلال الأسطول، كفاءة المسارات، ومعدلات الالتزام.',
  'جاهزية الخدمة المباشرة، الترويجات، وطوابير دعم اللاعبين.',
  'انحرافات الحرارة، تتبع التوقعات، والامتثال البيئي.',
  'الإشغال، رحلات النزلاء، ومشاعر التجربة.',
  'الإيرادات المتكررة، مجموعات التخلي، ورسم رحلة العميل.',
  'مراقبة التهديدات، الاستجابة للحوادث، وتقييم الوضع الأمني.',
  'مسار التوظيف، خرائط حرارة الأداء، ومخاطر التسرب.',
  'توازن التوليد، تنبيهات الأعطال، وجداول الصيانة.',
  'سرعة المنتجات، أداء المتاجر، ومستويات المخزون.',
  'صحة شبكة الحساسات، اتجاهات الحركة، وزمن الاستجابة.',
  'خط أنابيب البحث والتطوير، التجارب، وتقييم الابتكار.',
  'كمية الحملات، عبء المهام، ورضا العملاء.',
  'إنتاجية التصنيع، التوقفات، وتتبع الجودة.',
];

const gradientPalette = [
  'from-indigo-500/20 via-sky-400/20 to-purple-500/20',
  'from-slate-900/10 via-slate-400/10 to-blue-500/10',
  'from-fuchsia-500/20 via-purple-500/20 to-slate-900/40',
  'from-emerald-400/20 via-emerald-200/10 to-amber-200/10',
  'from-rose-500/25 via-orange-400/20 to-indigo-500/20',
  'from-cyan-500/20 via-teal-400/15 to-slate-900/15',
  'from-amber-400/20 via-rose-400/15 to-purple-400/15',
  'from-slate-900/15 via-blue-500/15 to-emerald-400/15',
  'from-purple-500/20 via-indigo-500/15 to-slate-900/15',
  'from-emerald-400/20 via-lime-300/15 to-cyan-300/15',
  'from-sky-500/20 via-indigo-400/20 to-blue-500/15',
  'from-teal-400/20 via-emerald-200/15 to-slate-200/15',
  'from-amber-400/20 via-emerald-200/15 to-slate-900/10',
  'from-purple-500/25 via-pink-400/20 to-indigo-400/15',
  'from-slate-900/20 via-cyan-400/15 to-emerald-200/10',
  'from-orange-400/20 via-rose-300/15 to-slate-900/10',
  'from-blue-500/20 via-indigo-300/15 to-purple-200/10',
  'from-slate-900/20 via-rose-400/15 to-purple-300/10',
  'from-teal-500/20 via-emerald-300/15 to-slate-200/10',
  'from-yellow-400/20 via-amber-300/15 to-slate-900/10',
  'from-pink-500/20 via-purple-400/15 to-indigo-300/10',
  'from-cyan-400/20 via-sky-300/15 to-slate-900/10',
  'from-violet-500/20 via-indigo-400/15 to-blue-300/10',
  'from-rose-500/20 via-rose-300/15 to-orange-200/10',
  'from-emerald-500/20 via-teal-300/15 to-slate-200/10',
];

const sidebarEntries = [
  {
    variant: 'glass' as const,
    titleEn: 'Aurora Glass Sidebar',
    titleAr: 'شريط جانبي بزجاج الشفق',
    descriptionEn: 'Glassmorphism shell with KPI badges and quick actions.',
    descriptionAr: 'واجهة زجاجية شفافة مع شارات مؤشرات الأداء وإجراءات سريعة.',
    accentClass: 'from-sky-500/20 via-indigo-500/10 to-transparent',
  },
  {
    variant: 'minimal' as const,
    titleEn: 'Minimal Structure',
    titleAr: 'هيكل مبسط',
    descriptionEn: 'Calm neutral palette with section dividers and subtle states.',
    descriptionAr: 'تدرج محايد هادئ مع فواصل أقسام وحالات دقيقة.',
    accentClass: 'from-slate-200/70 via-white to-slate-100/70',
  },
  {
    variant: 'icons' as const,
    titleEn: 'Icon Rail',
    titleAr: 'شريط الأيقونات',
    descriptionEn: 'Collapsed icon rail with tooltips and status beacons.',
    descriptionAr: 'شريط مضغوط للأيقونات مع تلميحات وحالات حالة.',
    accentClass: 'from-slate-900/50 via-slate-950/60 to-black/60',
  },
  {
    variant: 'accent' as const,
    titleEn: 'Gradient Momentum',
    titleAr: 'تدرج زخمي',
    descriptionEn: 'Bold gradient navigation with active state spotlight.',
    descriptionAr: 'تنقل بتدرج جريء مع إبراز لحالة التفعيل.',
    accentClass: 'from-indigo-500/40 via-purple-500/30 to-blue-500/20',
  },
  {
    variant: 'compact' as const,
    titleEn: 'Compact Actions',
    titleAr: 'إجراءات مضغوطة',
    descriptionEn: 'High density sidebar for ops teams with quick toggles.',
    descriptionAr: 'شريط جانبي عالي الكثافة لفرق العمليات مع مفاتيح سريعة.',
    accentClass: 'from-emerald-400/30 via-emerald-500/25 to-teal-500/25',
  },
  {
    variant: 'glass' as const,
    titleEn: 'Frosted Insights Sidebar',
    titleAr: 'شريط جانبي بزجاج مصنفر',
    descriptionEn: 'Lightweight command center with frosted glass finish.',
    descriptionAr: 'مركز أوامر خفيف مع لمسة زجاجية مصنفرة.',
    accentClass: 'from-blue-400/25 via-white/20 to-transparent',
  },
  {
    variant: 'minimal' as const,
    titleEn: 'Neutral Workspace Sidebar',
    titleAr: 'شريط مساحة العمل المحايدة',
    descriptionEn: 'Structured neutral navigation with contextual helpers.',
    descriptionAr: 'تنقل محايد منظم مع مساعدات سياقية.',
    accentClass: 'from-slate-100/80 via-white to-slate-50/60',
  },
  {
    variant: 'icons' as const,
    titleEn: 'Command Icon Rail',
    titleAr: 'سكة الأيقونات للأوامر',
    descriptionEn: 'Icon-centric rail with activity indicators and tooltips.',
    descriptionAr: 'سكة تعتمد على الأيقونات مع مؤشرات نشاط وتلميحات.',
    accentClass: 'from-slate-950/80 via-slate-900/60 to-purple-900/40',
  },
  {
    variant: 'accent' as const,
    titleEn: 'Volt Sidebar',
    titleAr: 'شريط فولت',
    descriptionEn: 'Vivid gradient shell for creative operations teams.',
    descriptionAr: 'غلاف متدرج نابض لفرق العمليات الإبداعية.',
    accentClass: 'from-purple-500/35 via-fuchsia-400/30 to-rose-400/20',
  },
  {
    variant: 'compact' as const,
    titleEn: 'Ops Compact Rail',
    titleAr: 'سكة العمليات المدمجة',
    descriptionEn: 'Dense quick-access rail optimised for operations metrics.',
    descriptionAr: 'سكة وصول سريعة مكثفة معدة لمؤشرات العمليات.',
    accentClass: 'from-emerald-500/35 via-teal-400/30 to-emerald-300/25',
  },
];

const topbarEntries = [
  {
    variant: 'accent' as const,
    titleEn: 'Vibrant Metrics Topbar',
    titleAr: 'شريط علوي للمؤشرات الحيوية',
    descriptionEn: 'Realtime metrics, search, and profile controls for SaaS products.',
    descriptionAr: 'مؤشرات لحظية، بحث، وأدوات حساب لمنتجات SaaS.',
    accentClass: 'from-indigo-500/30 via-sky-500/20 to-blue-500/10',
  },
  {
    variant: 'glass' as const,
    titleEn: 'Glass Breadcrumb Bar',
    titleAr: 'شريط فتات خبز زجاجي',
    descriptionEn: 'Transparent topbar with breadcrumbs and quick switches.',
    descriptionAr: 'شريط علوي شفاف مع مسارات تنقل ومفاتيح سريعة.',
    accentClass: 'from-white/40 via-slate-100/40 to-transparent',
  },
  {
    variant: 'minimal' as const,
    titleEn: 'Calm Corporate Topbar',
    titleAr: 'شريط علوي مؤسسي هادئ',
    descriptionEn: 'Enterprise-ready navigation with tabbed workspace selector.',
    descriptionAr: 'تنقل مؤسسي جاهز مع محدد مساحات عمل بعلامات تبويب.',
    accentClass: 'from-slate-200/60 via-blue-200/40 to-white/40',
  },
  {
    variant: 'icons' as const,
    titleEn: 'Dark Command Bar',
    titleAr: 'شريط أوامر داكن',
    descriptionEn: 'Neon-lit command palette with notifications and teams.',
    descriptionAr: 'لوحة أوامر مضيئة بالنيون مع تنبيهات وفرق.',
    accentClass: 'from-slate-900/50 via-purple-500/20 to-slate-950/60',
  },
  {
    variant: 'compact' as const,
    titleEn: 'Pastel Studio Bar',
    titleAr: 'شريط استوديو باستيل',
    descriptionEn: 'Playful pastel topbar with project switcher and tasks.',
    descriptionAr: 'شريط علوي بألوان باستيل مع مبدل مشاريع ومهام.',
    accentClass: 'from-rose-300/40 via-amber-200/30 to-teal-200/30',
  },
  {
    variant: 'accent' as const,
    titleEn: 'Aurora Product Bar',
    titleAr: 'شريط منتج الشفق',
    descriptionEn: 'Aurora gradient headbar for product status and alerts.',
    descriptionAr: 'شريط علوي بتدرج شفق لحالة المنتج والتنبيهات.',
    accentClass: 'from-purple-500/30 via-blue-500/20 to-teal-400/15',
  },
  {
    variant: 'glass' as const,
    titleEn: 'Frosted Operations Bar',
    titleAr: 'شريط العمليات المصنفر',
    descriptionEn: 'Glass effect topbar with controls and command palette.',
    descriptionAr: 'شريط علوي بتأثير زجاجي مع عناصر تحكم ولوحة أوامر.',
    accentClass: 'from-white/35 via-slate-100/30 to-transparent',
  },
  {
    variant: 'minimal' as const,
    titleEn: 'Neutral Workspace Bar',
    titleAr: 'شريط مساحة العمل المحايد',
    descriptionEn: 'Neutral topbar with pill navigation and action center.',
    descriptionAr: 'شريط علوي محايد مع تنقل كبسولي ومركز إجراءات.',
    accentClass: 'from-slate-200/60 via-slate-100/40 to-white/30',
  },
  {
    variant: 'icons' as const,
    titleEn: 'Signal Command Bar',
    titleAr: 'شريط أوامر الإشارة',
    descriptionEn: 'Dark command bar with status badges and quick tools.',
    descriptionAr: 'شريط أوامر داكن مع شارات حالة وأدوات سريعة.',
    accentClass: 'from-slate-950/60 via-purple-700/30 to-slate-900/40',
  },
  {
    variant: 'compact' as const,
    titleEn: 'Sprint Control Bar',
    titleAr: 'شريط التحكم في السبرنت',
    descriptionEn: 'Compact sprint planning bar with team selectors.',
    descriptionAr: 'شريط مدمج لتخطيط السبرنت مع محددات الفرق.',
    accentClass: 'from-emerald-400/30 via-teal-300/25 to-lime-200/20',
  },
];

const pageEntries = [
  {
    titleEn: 'Data Table Page',
    titleAr: 'صفحة الجداول البيانية',
    descriptionEn: 'Sortable & paginated analytics table with filters.',
    descriptionAr: 'جدول بيانات قابل للفرز مع ترقيم صفحات ومرشحات.',
    accentClass: 'from-slate-900/10 via-blue-400/10 to-slate-200/10',
  },
  {
    titleEn: 'Profile Page',
    titleAr: 'صفحة الملف الشخصي',
    descriptionEn: 'User profile, billing, and security preferences.',
    descriptionAr: 'ملف المستخدم، الفوترة، وتفضيلات الأمان.',
    accentClass: 'from-emerald-400/20 via-teal-300/15 to-slate-100/10',
  },
  {
    titleEn: 'Cards Layout Page',
    titleAr: 'صفحة بطاقات العرض',
    descriptionEn: 'Modular card layout with metrics and quick actions.',
    descriptionAr: 'تخطيط بطاقات معياري مع مؤشرات وإجراءات سريعة.',
    accentClass: 'from-purple-400/25 via-fuchsia-300/15 to-blue-200/10',
  },
  {
    titleEn: 'Analytics Page',
    titleAr: 'صفحة التحليلات',
    descriptionEn: 'Analytics storytelling layout with insights and charts.',
    descriptionAr: 'تخطيط تحليلي قصصي يتضمن رؤى ومخططات.',
    accentClass: 'from-indigo-500/20 via-slate-900/20 to-cyan-400/20',
  },
  {
    titleEn: 'Login Page',
    titleAr: 'صفحة تسجيل الدخول',
    descriptionEn: 'Modern authentication form with social login.',
    descriptionAr: 'نموذج مصادقة حديث مع تسجيل دخول اجتماعي.',
    accentClass: 'from-rose-500/20 via-orange-400/15 to-amber-200/10',
  },
  {
    titleEn: 'Billing Portal',
    titleAr: 'بوابة الفوترة',
    descriptionEn: 'Billing history, plans, and invoices.',
    descriptionAr: 'سجل الفواتير، الخطط، والفواتير الجاهزة.',
    accentClass: 'from-blue-400/20 via-indigo-300/15 to-slate-200/10',
  },
  {
    titleEn: 'Team Overview',
    titleAr: 'نظرة عامة على الفريق',
    descriptionEn: 'Team member insights, workload, and activity.',
    descriptionAr: 'رؤى أعضاء الفريق، عبء العمل، والنشاط.',
    accentClass: 'from-emerald-400/20 via-sky-300/15 to-slate-200/10',
  },
  {
    titleEn: 'Audit Log',
    titleAr: 'سجل التدقيق',
    descriptionEn: 'Security event log with filters and export actions.',
    descriptionAr: 'سجل الأحداث الأمنية مع مرشحات وخيارات تصدير.',
    accentClass: 'from-slate-900/20 via-indigo-400/15 to-slate-200/10',
  },
  {
    titleEn: 'Onboarding Checklist',
    titleAr: 'قائمة التهيئة',
    descriptionEn: 'Interactive onboarding with progress and tasks.',
    descriptionAr: 'تهيئة تفاعلية مع تقدم ومهام.',
    accentClass: 'from-purple-400/20 via-pink-300/15 to-amber-200/10',
  },
  {
    titleEn: 'Settings Hub',
    titleAr: 'مركز الإعدادات',
    descriptionEn: 'Unified settings with tabs and notifications.',
    descriptionAr: 'إعدادات موحدة مع علامات تبويب وتنبيهات.',
    accentClass: 'from-slate-200/60 via-white/40 to-slate-100/30',
  },
];

const toComponentName = (prefix: string, index: number) => `${prefix}${index + 1}`.replace(/\W+/g, '');
const generateDashboardCode = (title: string, index: number) => {
  const componentName = toComponentName('DashboardSample', index);
  return `import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const ${componentName} = () => {
  return (
    <div className="space-y-6 bg-background p-6">
      {/* Grid أساسي */}
      <div className="grid gap-6 md:grid-cols-4">
        
        {/* بطاقة Overview */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>\${title} Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              This card provides a summary view of the main KPIs and insights.
            </p>
          </CardContent>
        </Card>

        {/* بطاقة KPI 1 */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,200</div>
            <p className="text-sm text-green-600">+12% from last week</p>
          </CardContent>
        </Card>

        {/* بطاقة KPI 2 */}
        <Card>
          <CardHeader>
            <CardTitle>Active Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8,340</div>
            <p className="text-sm text-blue-600">+5% this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Grid إضافي لبطاقات ثانية */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Customer Satisfaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-sm text-muted-foreground">Stable vs last quarter</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Churn Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.4%</div>
            <p className="text-sm text-red-600">+0.4% since last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Conversion Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-1">
              <li>Visitors: <span className="font-semibold">50,000</span></li>
              <li>Signups: <span className="font-semibold">12,000</span></li>
              <li>Purchases: <span className="font-semibold">3,400</span></li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};`;
};


const dashboardId = (index: number) => `dashboard-${index + 1}`;
const navId = (prefix: 'sidebar' | 'topbar', index: number) => `${prefix}-${index + 1}`;
const pageId = (title: string, index: number) => {
  const kebab = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return kebab.length > 0 ? kebab : `page-${index + 1}`;
};

export const DASHBOARD_PREVIEWS: DashboardPreview[] = dashboardTitlesEn.map((titleEn, index) => {
  const id = dashboardId(index);
  const titleAr = dashboardTitlesAr[index] ?? titleEn;
  const descriptionEn = dashboardDescriptionsEn[index] ?? '';
  const descriptionAr = dashboardDescriptionsAr[index] ?? descriptionEn;

  return {
    id,
    title: makeText(titleEn, titleAr),
    description: makeText(descriptionEn, descriptionAr),
    accentClass: gradientPalette[index % gradientPalette.length],
    route: `/${id}`,
    code: generateDashboardCode(titleEn, index),
  };
});

export const SIDEBAR_SHOWCASE: NavPreview[] = sidebarEntries.map((entry, index) => {
  const id = navId('sidebar', index);

  return {
    id,
    title: makeText(entry.titleEn, entry.titleAr),
    description: makeText(entry.descriptionEn, entry.descriptionAr),
    accentClass: entry.accentClass,
    variant: entry.variant,
    route: `/sidebars/${id}`,
  };
});

export const TOPBAR_SHOWCASE: NavPreview[] = topbarEntries.map((entry, index) => {
  const id = navId('topbar', index);

  return {
    id,
    title: makeText(entry.titleEn, entry.titleAr),
    description: makeText(entry.descriptionEn, entry.descriptionAr),
    accentClass: entry.accentClass,
    variant: entry.variant,
    route: `/topbars/${id}`,
  };
});

export const PAGE_SHOWCASE: PagePreview[] = pageEntries.map((entry, index) => {
  const id = pageId(entry.titleEn, index);

  return {
    id,
    title: makeText(entry.titleEn, entry.titleAr),
    description: makeText(entry.descriptionEn, entry.descriptionAr),
    accentClass: entry.accentClass,
    route: `/pages/${id}`,
  };
});
