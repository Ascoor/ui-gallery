import type { ReactNode } from "react";

import type { LocalizedText } from "@/data/showcase";
import { cn } from "@/lib/utils";

const makeText = (en: string, ar: string): LocalizedText => ({ en, ar });

export type SidebarPreviewRendererProps = {
  direction: "ltr" | "rtl";
  theme: "light" | "dark";
  mode: "card" | "detail";
};

export type SidebarPreviewDefinition = {
  render: (props: SidebarPreviewRendererProps) => ReactNode;
  features: LocalizedText[];
};

type SidebarCardDefinition = {
  id: string;
  gradient: string;
  headerBadge: LocalizedText;
  headerTitle: LocalizedText;
  headerSubtitle: LocalizedText;
  navItems: LocalizedText[];
  activeIndex: number;
  activeTag: LocalizedText;
  activeTagClass: string;
  quickStatLabel: LocalizedText;
  quickStatValue: string;
  quickStatDelta: string;
  quickStatDeltaClass: string;
  footerLabel: LocalizedText;
  footerStatus: LocalizedText;
  cards: Array<{
    title: LocalizedText;
    value: string;
    delta?: string;
    deltaClass?: string;
    subtitle?: LocalizedText;
  }>;
  timeline?: LocalizedText[];
  features: LocalizedText[];
};

const getText = (text: LocalizedText, direction: "ltr" | "rtl") =>
  direction === "rtl" ? text.ar : text.en;

const createSidebarDefinition = (definition: SidebarCardDefinition): SidebarPreviewDefinition => {
  const render = ({ direction, theme, mode }: SidebarPreviewRendererProps) => {
    const navLabels = definition.navItems.map((item) => getText(item, direction));
    const cards = mode === "card" ? definition.cards.slice(0, 2) : definition.cards;
    const timeline = definition.timeline && mode === "detail" ? definition.timeline : [];
    const navWidth = mode === "card" ? "w-40" : "w-56";
    const navPadding = mode === "card" ? "p-3" : "p-5";
    const navText = mode === "card" ? "text-[0.6rem]" : "text-xs";
    const navItemPadding = mode === "card" ? "px-2.5 py-1.5" : "px-3.5 py-2";
    const containerHeight = mode === "card" ? "h-48" : "h-[420px]";
    const contentPadding = mode === "card" ? "p-4" : "p-6";
    const contentGrid = mode === "card" ? "grid-cols-1" : "sm:grid-cols-2";
    const isDark = theme === "dark";
    const mutedTextClass = isDark ? "text-slate-300/80" : "text-muted-foreground";
    const accentBorder = isDark ? "border-white/10" : "border-border/60";
    const surfaceBg = isDark ? "bg-slate-900/70" : "bg-card/80";
    const widgetBg = isDark ? "bg-slate-900/80" : "bg-background/80";
    const subtleBg = isDark ? "bg-slate-900/60" : "bg-background/70";
    const chipBorder = isDark ? "border border-white/20" : "border border-border/60";

    return (
      <div
        dir={direction}
        className={cn(
          "flex w-full overflow-hidden rounded-[1.75rem] shadow-lg shadow-black/5 transition-colors",
          containerHeight,
          direction === "rtl" && "flex-row-reverse",
          isDark
            ? "border border-white/10 bg-slate-950 text-slate-100"
            : "border border-border/60 bg-background/80 text-slate-900",
        )}
      >
        <aside
          className={cn(
            "flex h-full flex-col justify-between rounded-[1.75rem] text-white",
            definition.gradient,
            navWidth,
            navPadding,
            navText,
          )}
        >
          <header className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-sm font-semibold">
                SB
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.3em]">
                {getText(definition.headerBadge, direction)}
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold">
                {getText(definition.headerTitle, direction)}
              </p>
              <p className="text-[0.7rem] text-white/70">
                {getText(definition.headerSubtitle, direction)}
              </p>
            </div>
          </header>

          <nav className="space-y-2">
            {navLabels.map((label, index) => (
              <div
                key={`${label}-${index}`}
                className={cn(
                  "flex items-center justify-between rounded-xl border border-white/10 text-[0.65rem]",
                  navItemPadding,
                  index === definition.activeIndex
                    ? "bg-white/15 text-white shadow-lg shadow-black/10"
                    : "bg-white/5 text-white/70",
                )}
              >
                <span>{label}</span>
                {index === definition.activeIndex ? (
                  <span
                    className={cn(
                      "rounded-full px-2 py-1 text-[0.5rem] font-semibold uppercase tracking-[0.35em]",
                      definition.activeTagClass,
                    )}
                  >
                    {getText(definition.activeTag, direction)}
                  </span>
                ) : null}
              </div>
            ))}
          </nav>

          <footer className="space-y-2 text-[0.65rem]">
            <div className="rounded-xl bg-white/10 p-3">
              <p className="text-[0.5rem] uppercase tracking-[0.35em] text-white/70">
                {getText(definition.quickStatLabel, direction)}
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-lg font-semibold text-white">
                  {definition.quickStatValue}
                </span>
                <span className={cn("text-[0.55rem] font-semibold", definition.quickStatDeltaClass)}>
                  {definition.quickStatDelta}
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-white/70">
              <div className="flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-white/15" />
                <span>{getText(definition.footerLabel, direction)}</span>
              </div>
              <span className="text-[0.5rem] uppercase tracking-[0.35em]">
                {getText(definition.footerStatus, direction)}
              </span>
            </div>
          </footer>
        </aside>

        <section
          className={cn(
            "flex flex-1 flex-col gap-4",
            surfaceBg,
            contentPadding,
            direction === "rtl" && "text-right",
          )}
        >
          <div className={cn("flex items-center justify-between text-[0.65rem]", mutedTextClass)}>
            <span>{getText(makeText("Dashboard", "لوحة"), direction)}</span>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-1 text-[0.55rem]",
                chipBorder,
              )}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {getText(makeText("Live", "مباشر"), direction)}
            </span>
          </div>

          <div className={cn("grid gap-3", contentGrid)}>
            {cards.map((card, index) => (
              <article
                key={`${card.value}-${index}`}
                className={cn("rounded-2xl border p-3 text-[0.7rem]", accentBorder, widgetBg)}
              >
                <p className={cn("text-[0.5rem] uppercase tracking-[0.35em]", mutedTextClass)}>
                  {getText(card.title, direction)}
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-base font-semibold text-foreground">{card.value}</span>
                  {card.delta ? (
                    <span className={cn("text-[0.6rem] font-semibold", card.deltaClass)}>
                      {card.delta}
                    </span>
                  ) : null}
                </div>
                {card.subtitle ? (
                  <p className={cn("mt-2 text-[0.6rem]", mutedTextClass)}>
                    {getText(card.subtitle, direction)}
                  </p>
                ) : null}
              </article>
            ))}
          </div>

          {timeline.length ? (
            <div className={cn("rounded-2xl border p-4 text-[0.65rem]", accentBorder, subtleBg)}>
              <p className={cn("text-[0.55rem] uppercase tracking-[0.35em]", mutedTextClass)}>
                {getText(makeText("Highlights", "مستجدات"), direction)}
              </p>
              <ul className="mt-3 space-y-2">
                {timeline.map((item, index) => (
                  <li key={`${item.en}-${index}`} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                    <span className={cn("text-[0.6rem]", mutedTextClass)}>
                      {getText(item, direction)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      </div>
    );
  };

  return {
    render,
    features: definition.features,
  };
};

const definitions: SidebarCardDefinition[] = [
  {
    id: "sidebar-1",
    gradient: "bg-gradient-to-br from-sky-600/70 via-indigo-600/60 to-slate-900/60",
    headerBadge: makeText("Ops", "عمليات"),
    headerTitle: makeText("Aurora Logistics", "أورورا للنقل"),
    headerSubtitle: makeText("Command center for fleet teams", "مركز تحكم لفرق الأسطول"),
    navItems: [
      makeText("Overview", "نظرة عامة"),
      makeText("Fleet", "الأسطول"),
      makeText("Customers", "العملاء"),
      makeText("Automation", "الأتمتة"),
    ],
    activeIndex: 1,
    activeTag: makeText("Live", "مباشر"),
    activeTagClass: "bg-sky-500/30 text-white",
    quickStatLabel: makeText("On-time rate", "معدل الالتزام"),
    quickStatValue: "96.8%",
    quickStatDelta: "+2.3%",
    quickStatDeltaClass: "text-emerald-300",
    footerLabel: makeText("Driver updates", "تحديثات السائقين"),
    footerStatus: makeText("Sync", "متزامن"),
    cards: [
      {
        title: makeText("Active routes", "الطرق النشطة"),
        value: "42",
        delta: "+5",
        deltaClass: "text-emerald-500",
        subtitle: makeText("Priority hubs stabilised", "استقرار المحاور ذات الأولوية"),
      },
      {
        title: makeText("Incidents", "الحوادث"),
        value: "3",
        delta: "-1",
        deltaClass: "text-emerald-500",
        subtitle: makeText("Mitigated within 12m", "تمت المعالجة خلال 12 دقيقة"),
      },
      {
        title: makeText("Utilisation", "نسبة الاستغلال"),
        value: "78%",
        delta: "+4%",
        deltaClass: "text-emerald-500",
        subtitle: makeText("Peak window forecast", "توقع نافذة الذروة"),
      },
      {
        title: makeText("Dispatch queue", "قائمة الإرسال"),
        value: "12",
        delta: "-3",
        deltaClass: "text-emerald-500",
      },
    ],
    timeline: [
      makeText("North hub cleared temperature alert", "إزالة تنبيه الحرارة في المحور الشمالي"),
      makeText("Customs queue unlocked for DXB", "تم فتح طابور الجمارك لمسار دبي"),
      makeText("Two priority orders rerouted", "إعادة توجيه طلبين ذوي أولوية"),
    ],
    features: [
      makeText("Glassmorphism shell with live fleet KPI badges", "واجهة زجاجية تعرض مؤشرات أداء الأسطول المباشرة"),
      makeText("Quick command drawer for dispatch actions", "درج أوامر سريع لإجراءات الإرسال"),
      makeText("Timeline of operations highlights for duty managers", "خط زمني لأبرز أحداث التشغيل لمديري النوبات"),
    ],
  },
  {
    id: "sidebar-2",
    gradient: "bg-gradient-to-br from-slate-200 via-slate-100 to-white/80 text-slate-900",
    headerBadge: makeText("Workspace", "مساحة العمل"),
    headerTitle: makeText("Minimal Structure", "هيكل مبسط"),
    headerSubtitle: makeText("Calm dashboard for knowledge teams", "لوحة هادئة لفرق المعرفة"),
    navItems: [
      makeText("Home", "الرئيسية"),
      makeText("Docs", "المستندات"),
      makeText("Sprints", "السباقات"),
      makeText("Archive", "الأرشيف"),
    ],
    activeIndex: 0,
    activeTag: makeText("Focus", "تركيز"),
    activeTagClass: "bg-slate-900/80 text-slate-100",
    quickStatLabel: makeText("Research lines", "مسارات البحث"),
    quickStatValue: "24",
    quickStatDelta: "+3",
    quickStatDeltaClass: "text-emerald-600",
    footerLabel: makeText("Shared notes", "ملاحظات مشتركة"),
    footerStatus: makeText("Updated", "محدث"),
    cards: [
      {
        title: makeText("Active briefs", "الملخصات النشطة"),
        value: "18",
        delta: "+6",
        deltaClass: "text-emerald-600",
      },
      {
        title: makeText("Review queue", "قائمة المراجعة"),
        value: "4",
        delta: "-2",
        deltaClass: "text-emerald-600",
      },
      {
        title: makeText("Approvals", "الموافقات"),
        value: "12",
        delta: "+1",
        deltaClass: "text-emerald-600",
      },
      {
        title: makeText("Handover", "التسليم"),
        value: "Tomorrow",
        subtitle: makeText("Team sync at 09:30", "اجتماع الفريق 09:30"),
      },
    ],
    timeline: [
      makeText("Weekly planning ready to publish", "خطة الأسبوع جاهزة للنشر"),
      makeText("Knowledge base v3 shipped", "إصدار قاعدة المعرفة 3.0"),
    ],
    features: [
      makeText("Neutral surface emphasises content hierarchy", "سطح محايد يبرز تسلسل المحتوى"),
      makeText("Section dividers with contextual helper text", "فواصل أقسام مع نص توضيحي سياقي"),
      makeText("Focus badge toggles distraction-free mode", "شارة التركيز لتفعيل وضع خالٍ من الإلهاء"),
    ],
  },
  {
    id: "sidebar-3",
    gradient: "bg-gradient-to-b from-slate-950 via-slate-900 to-black",
    headerBadge: makeText("Rail", "مسار"),
    headerTitle: makeText("Command Icons", "أيقونات الأوامر"),
    headerSubtitle: makeText("Compact rail for power users", "مسار مدمج للمستخدمين المتقدمين"),
    navItems: [
      makeText("Pulse", "النشاط"),
      makeText("Teams", "الفرق"),
      makeText("Signals", "الإشارات"),
      makeText("Archive", "الأرشيف"),
    ],
    activeIndex: 2,
    activeTag: makeText("New", "جديد"),
    activeTagClass: "bg-purple-500/30 text-purple-200",
    quickStatLabel: makeText("Alerts muted", "تنبيهات صامتة"),
    quickStatValue: "12",
    quickStatDelta: "-5",
    quickStatDeltaClass: "text-emerald-400",
    footerLabel: makeText("Status beacons", "منارات الحالة"),
    footerStatus: makeText("Synced", "متزامن"),
    cards: [
      {
        title: makeText("Realtime load", "الحمل المباشر"),
        value: "62%",
        delta: "+7%",
        deltaClass: "text-purple-300",
      },
      {
        title: makeText("Mentions", "الإشارات"),
        value: "128",
        delta: "+24",
        deltaClass: "text-purple-300",
      },
      {
        title: makeText("Escalations", "التصعيدات"),
        value: "2",
        delta: "-1",
        deltaClass: "text-emerald-400",
      },
      {
        title: makeText("Last action", "آخر إجراء"),
        value: "2m ago",
        subtitle: makeText("Response sent to Ops", "تم الرد لعمليات"),
      },
    ],
    timeline: [
      makeText("Critical alert resolved automatically", "تمت معالجة التنبيه الحرج تلقائيًا"),
      makeText("Four quick wins suggested", "اقتراح أربعة إجراءات سريعة"),
    ],
    features: [
      makeText("Icon-only navigation with animated tooltips", "تنقل بالأيقونات فقط مع تلميحات متحركة"),
      makeText("Beacon strip shows live alert state", "شريط المنارات يعرض حالة التنبيه المباشرة"),
      makeText("Compact stat tiles for power monitoring", "بلاطات إحصائية مدمجة لمراقبة الأداء"),
    ],
  },
  {
    id: "sidebar-4",
    gradient: "bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600",
    headerBadge: makeText("Studios", "الاستوديو"),
    headerTitle: makeText("Gradient Momentum", "تدرج زخمي"),
    headerSubtitle: makeText("High energy shell for product squads", "غلاف عالي الحيوية لفرق المنتجات"),
    navItems: [
      makeText("Planning", "التخطيط"),
      makeText("Roadmap", "خارطة الطريق"),
      makeText("Releases", "الإصدارات"),
      makeText("Insights", "الرؤى"),
    ],
    activeIndex: 0,
    activeTag: makeText("Sprint", "سباق"),
    activeTagClass: "bg-amber-400/30 text-white",
    quickStatLabel: makeText("Active epics", "الملاحم النشطة"),
    quickStatValue: "8",
    quickStatDelta: "+2",
    quickStatDeltaClass: "text-amber-200",
    footerLabel: makeText("Approval", "اعتماد"),
    footerStatus: makeText("Required", "مطلوب"),
    cards: [
      {
        title: makeText("Velocity", "السرعة"),
        value: "42 pts",
        delta: "+6",
        deltaClass: "text-amber-300",
      },
      {
        title: makeText("Focus tasks", "مهام التركيز"),
        value: "12",
        delta: "-3",
        deltaClass: "text-emerald-300",
      },
      {
        title: makeText("Retro inputs", "ملاحظات المراجعة"),
        value: "19",
        subtitle: makeText("Team follow-up required", "يتطلب متابعة الفريق"),
      },
      {
        title: makeText("Design ops", "عمليات التصميم"),
        value: "6",
      },
    ],
    timeline: [
      makeText("Sprint 28 handoff scheduled", "تسليم السبرنت 28 مجدول"),
      makeText("UX prototype approved", "المخطط الأولي للتجربة معتمد"),
    ],
    features: [
      makeText("Gradient header with sprint spotlight", "رأس متدرج يبرز حالة السبرنت"),
      makeText("Embedded velocity metrics in sidebar", "دمج مؤشرات السرعة في الشريط الجانبي"),
      makeText("Content canvas primes release status cards", "منطقة المحتوى تعرض بطاقات حالة الإصدار"),
    ],
  },
  {
    id: "sidebar-5",
    gradient: "bg-gradient-to-br from-emerald-500 via-teal-400 to-emerald-600",
    headerBadge: makeText("Ops", "العمليات"),
    headerTitle: makeText("Compact Actions", "إجراءات مضغوطة"),
    headerSubtitle: makeText("Dense control panel for operations", "لوحة تحكم كثيفة للعمليات"),
    navItems: [
      makeText("Queue", "قائمة"),
      makeText("Segments", "شرائح"),
      makeText("Automation", "أتمتة"),
      makeText("Audits", "تدقيق"),
    ],
    activeIndex: 0,
    activeTag: makeText("Hot", "ساخن"),
    activeTagClass: "bg-emerald-300/40 text-white",
    quickStatLabel: makeText("Active toggles", "المفاتيح النشطة"),
    quickStatValue: "14",
    quickStatDelta: "+4",
    quickStatDeltaClass: "text-white",
    footerLabel: makeText("Emergency mode", "وضع الطوارئ"),
    footerStatus: makeText("Armed", "جاهز"),
    cards: [
      {
        title: makeText("Escalations", "التصعيدات"),
        value: "5",
        delta: "+1",
        deltaClass: "text-red-500",
      },
      {
        title: makeText("Resolution", "الحل"),
        value: "18m",
        delta: "-6m",
        deltaClass: "text-emerald-300",
      },
      {
        title: makeText("Automation", "أتمتة"),
        value: "32%",
        delta: "+5%",
        deltaClass: "text-emerald-300",
      },
      {
        title: makeText("Operators", "المشغلون"),
        value: "12",
      },
    ],
    timeline: [
      makeText("Alert bridge armed for tier-one incidents", "تفعيل جسر التنبيه للحوادث عالية الأولوية"),
      makeText("Ops digest sent to leadership", "تقرير العمليات أرسل للإدارة"),
    ],
    features: [
      makeText("Compact layout with stacked action toggles", "تصميم مدمج مع مفاتيح إجراءات مكدسة"),
      makeText("Prominent status chip for emergency mode", "شارة حالة بارزة لوضع الطوارئ"),
      makeText("Doubles as command surface for incident response", "يعمل كمنصة أوامر لمعالجة الحوادث"),
    ],
  },
  {
    id: "sidebar-6",
    gradient: "bg-gradient-to-br from-blue-500/60 via-blue-400/40 to-white/30",
    headerBadge: makeText("Insights", "الرؤى"),
    headerTitle: makeText("Frosted Insights", "رؤى مصفّحة"),
    headerSubtitle: makeText("Lightweight analytics shell", "غلاف خفيف للتحليلات"),
    navItems: [
      makeText("Pulse", "النبض"),
      makeText("Journeys", "الرحلات"),
      makeText("Segments", "الشرائح"),
      makeText("Archive", "الأرشيف"),
    ],
    activeIndex: 0,
    activeTag: makeText("Fresh", "حديث"),
    activeTagClass: "bg-white/50 text-blue-700",
    quickStatLabel: makeText("Net retention", "صافي الاحتفاظ"),
    quickStatValue: "108%",
    quickStatDelta: "+6%",
    quickStatDeltaClass: "text-blue-700",
    footerLabel: makeText("Sync workspace", "مساحة المزامنة"),
    footerStatus: makeText("Aligned", "متوافق"),
    cards: [
      {
        title: makeText("MQL volume", "حجم العملاء المحتملين"),
        value: "3.2K",
        delta: "+240",
        deltaClass: "text-blue-600",
      },
      {
        title: makeText("Conversion", "التحويل"),
        value: "5.8%",
        delta: "+0.8%",
        deltaClass: "text-blue-600",
      },
      {
        title: makeText("Churn", "التسرب"),
        value: "1.4%",
        delta: "-0.5%",
        deltaClass: "text-emerald-500",
      },
      {
        title: makeText("Sessions", "الجلسات"),
        value: "18K",
      },
    ],
    timeline: [
      makeText("Voice of customer notes added", "إضافة ملاحظات صوت العميل"),
      makeText("Health score recalibrated", "إعادة معايرة درجة الصحة"),
    ],
    features: [
      makeText("Translucent sidebar with frosted glass panels", "شريط جانبي شبه شفاف مع ألواح زجاجية مصفّرة"),
      makeText("Analytics highlights pinned to navigation", "تثبيت أبرز التحليلات في التنقل"),
      makeText("Support lane summarises customer health signals", "شريط الدعم يلخص إشارات صحة العملاء"),
    ],
  },
  {
    id: "sidebar-7",
    gradient: "bg-gradient-to-br from-slate-200 via-white to-slate-50",
    headerBadge: makeText("Workspace", "مساحة العمل"),
    headerTitle: makeText("Neutral Workspace", "مساحة عمل محايدة"),
    headerSubtitle: makeText("For billing & account teams", "لفرق الفوترة والحسابات"),
    navItems: [
      makeText("Billing", "الفوترة"),
      makeText("Invoices", "الفواتير"),
      makeText("Plans", "الخطط"),
      makeText("Usage", "الاستخدام"),
    ],
    activeIndex: 1,
    activeTag: makeText("Due", "مستحق"),
    activeTagClass: "bg-amber-500/20 text-amber-600",
    quickStatLabel: makeText("Pending invoices", "الفواتير المعلقة"),
    quickStatValue: "6",
    quickStatDelta: "-2",
    quickStatDeltaClass: "text-emerald-600",
    footerLabel: makeText("Auto reminders", "تذكيرات تلقائية"),
    footerStatus: makeText("Running", "قيد التشغيل"),
    cards: [
      {
        title: makeText("ARR", "الإيراد السنوي"),
        value: "$2.4M",
        delta: "+12%",
        deltaClass: "text-emerald-600",
      },
      {
        title: makeText("Overdue", "متأخر"),
        value: "$38K",
        delta: "-5%",
        deltaClass: "text-emerald-600",
      },
      {
        title: makeText("Credits", "الأرصدة"),
        value: "$4.5K",
      },
      {
        title: makeText("Last sync", "آخر مزامنة"),
        value: "14m",
      },
    ],
    timeline: [
      makeText("Reminder sequence updated", "تحديث تسلسل التذكير"),
      makeText("Finance export ready", "تصدير المالية جاهز"),
    ],
    features: [
      makeText("Section dividers separate billing scopes", "فواصل الأقسام تفصل نطاقات الفوترة"),
      makeText("Status chips surface due invoices instantly", "شرائح الحالة تظهر الفواتير المستحقة فورًا"),
      makeText("Timeline explains automated reminders", "الخط الزمني يوضح التذكيرات التلقائية"),
    ],
  },
  {
    id: "sidebar-8",
    gradient: "bg-gradient-to-b from-slate-950 via-purple-900/80 to-black",
    headerBadge: makeText("Command", "أمر"),
    headerTitle: makeText("Command Icon Rail", "سكة أوامر أيقونية"),
    headerSubtitle: makeText("Signals dashboard shortcuts", "اختصارات لوحة الإشارات"),
    navItems: [
      makeText("Signals", "الإشارات"),
      makeText("Automation", "الأتمتة"),
      makeText("Routing", "التوجيه"),
      makeText("Team", "الفريق"),
    ],
    activeIndex: 0,
    activeTag: makeText("Sync", "مزامنة"),
    activeTagClass: "bg-purple-500/30 text-purple-200",
    quickStatLabel: makeText("Muted alerts", "تنبيهات صامتة"),
    quickStatValue: "18",
    quickStatDelta: "-4",
    quickStatDeltaClass: "text-emerald-400",
    footerLabel: makeText("Handover", "تسليم"),
    footerStatus: makeText("Ready", "جاهز"),
    cards: [
      {
        title: makeText("Signal health", "صحة الإشارة"),
        value: "92%",
        delta: "+3%",
        deltaClass: "text-purple-300",
      },
      {
        title: makeText("Pulse", "النبض"),
        value: "126",
        delta: "+18",
        deltaClass: "text-purple-300",
      },
      {
        title: makeText("Playbooks", "الأدلة"),
        value: "9",
      },
      {
        title: makeText("Checks", "الفحوصات"),
        value: "14",
      },
    ],
    timeline: [
      makeText("Incident playbook triggered", "تشغيل دليل الحوادث"),
      makeText("Automation passthrough validated", "تم التحقق من تمرير الأتمتة"),
    ],
    features: [
      makeText("Icon rail emphasises power commands", "مسار الأيقونات يبرز أوامر الطاقة"),
      makeText("Live signal health meter with trend", "مقياس صحة الإشارات المباشرة مع الاتجاه"),
      makeText("Timeline documents automation triggers", "الخط الزمني يوثق مشغلات الأتمتة"),
    ],
  },
  {
    id: "sidebar-9",
    gradient: "bg-gradient-to-br from-fuchsia-500 via-purple-500 to-rose-500",
    headerBadge: makeText("Creators", "المبدعون"),
    headerTitle: makeText("Volt Sidebar", "شريط فولت"),
    headerSubtitle: makeText("Creative ops toolkit", "مجموعة أدوات العمليات الإبداعية"),
    navItems: [
      makeText("Campaigns", "الحملات"),
      makeText("Studios", "الاستوديوهات"),
      makeText("Assets", "الأصول"),
      makeText("Calendar", "التقويم"),
    ],
    activeIndex: 0,
    activeTag: makeText("Live", "مباشر"),
    activeTagClass: "bg-amber-300/40 text-white",
    quickStatLabel: makeText("Live drops", "الإصدارات المباشرة"),
    quickStatValue: "5",
    quickStatDelta: "+2",
    quickStatDeltaClass: "text-white",
    footerLabel: makeText("Shot list", "قائمة اللقطات"),
    footerStatus: makeText("Queued", "في الانتظار"),
    cards: [
      {
        title: makeText("Reach", "الوصول"),
        value: "82K",
        delta: "+14%",
        deltaClass: "text-emerald-200",
      },
      {
        title: makeText("Engagement", "التفاعل"),
        value: "9.3%",
        delta: "+1.8%",
        deltaClass: "text-emerald-200",
      },
      {
        title: makeText("Creators", "المبدعون"),
        value: "24",
      },
      {
        title: makeText("Requests", "الطلبات"),
        value: "8",
      },
    ],
    timeline: [
      makeText("Collab studio kicks off in 45m", "بدء استوديو التعاون خلال 45 دقيقة"),
      makeText("Shot list approved by producers", "تمت الموافقة على قائمة اللقطات"),
    ],
    features: [
      makeText("Vibrant gradient shell for creative workflows", "غلاف متدرج نابض لسير العمل الإبداعي"),
      makeText("Live drop counter for release coordination", "عداد الإصدارات المباشرة لتنسيق الإطلاق"),
      makeText("Campaign KPI tiles emphasise storytelling", "بطاقات مؤشرات الحملة تبرز سرد القصص"),
    ],
  },
  {
    id: "sidebar-10",
    gradient: "bg-gradient-to-br from-emerald-500 via-teal-400 to-emerald-300",
    headerBadge: makeText("Ops", "العمليات"),
    headerTitle: makeText("Ops Compact Rail", "سكة عمليات مدمجة"),
    headerSubtitle: makeText("Optimised for dashboards with metrics", "محسّنة للوحة تحكم بالمؤشرات"),
    navItems: [
      makeText("Overview", "نظرة عامة"),
      makeText("Alerts", "تنبيهات"),
      makeText("Compliance", "التوافق"),
      makeText("Reports", "تقارير"),
    ],
    activeIndex: 2,
    activeTag: makeText("Guard", "حماية"),
    activeTagClass: "bg-emerald-200/50 text-emerald-900",
    quickStatLabel: makeText("Checks passed", "الفحوصات الناجحة"),
    quickStatValue: "124",
    quickStatDelta: "+12",
    quickStatDeltaClass: "text-emerald-900",
    footerLabel: makeText("Audit trail", "سجل المراجعة"),
    footerStatus: makeText("Locked", "مؤمن"),
    cards: [
      {
        title: makeText("Compliance score", "درجة الامتثال"),
        value: "98%",
        delta: "+1.2%",
        deltaClass: "text-emerald-700",
      },
      {
        title: makeText("Alerts", "تنبيهات"),
        value: "3",
        delta: "-2",
        deltaClass: "text-emerald-700",
      },
      {
        title: makeText("Policies", "السياسات"),
        value: "12",
      },
      {
        title: makeText("Reports", "تقارير"),
        value: "6",
      },
    ],
    timeline: [
      makeText("All regions aligned with policy v5", "جميع المناطق متوافقة مع السياسة الإصدار 5"),
      makeText("Next audit scheduled for Monday", "تدقيق قادم يوم الاثنين"),
    ],
    features: [
      makeText("Metric-heavy sidebar for governance teams", "شريط جانبي غني بالمؤشرات لفرق الحوكمة"),
      makeText("Guard badge highlights compliance focus", "شارة الحماية تبرز تركيز الامتثال"),
      makeText("Audit log shortcut anchored in footer", "اختصار سجل التدقيق مثبت في التذييل"),
    ],
  },
];

export const SIDEBAR_PREVIEW_REGISTRY: Record<string, SidebarPreviewDefinition> = definitions.reduce(
  (acc, definition) => {
    acc[definition.id] = createSidebarDefinition(definition);
    return acc;
  },
  {} as Record<string, SidebarPreviewDefinition>,
);
