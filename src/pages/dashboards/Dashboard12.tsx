import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';
import {
  Activity,
  Camera,
  Heart,
  MessageCircle,
  Share2,
  Sparkles,
  Users,
} from 'lucide-react';

const spotlightStories = [
  {
    titleEn: 'Creator collab series',
    titleAr: 'سلسلة تعاون المبدعين',
    metric: '32.4K views',
    pulse: '+18% week',
  },
  {
    titleEn: 'Retention challenge',
    titleAr: 'تحدي الحفاظ على المتابعين',
    metric: '12.1K joins',
    pulse: '+9% day',
  },
  {
    titleEn: 'Product teaser drops',
    titleAr: 'إصدارات تشويقية للمنتج',
    metric: '8.6K shares',
    pulse: '+22% week',
  },
];

const realtimeMentions = [
  { label: 'TikTok', value: 1240 },
  { label: 'Instagram', value: 980 },
  { label: 'X / Twitter', value: 720 },
  { label: 'YouTube', value: 360 },
];

const communityFeed = [
  {
    author: 'Mona Design Lab',
    handle: '@monadesign',
    excerpt: 'Loved the new dashboard – can we get a dark mode walkthrough? 💡',
    mood: 'positive',
  },
  {
    author: 'Growth Stack',
    handle: '@growthstack',
    excerpt: 'Our audience voted 78% in favour of the latest layout. Publishing insights tomorrow.',
    mood: 'info',
  },
  {
    author: 'Product Circle',
    handle: '@productcircle',
    excerpt: 'Looking for collaborators on the upcoming remote work stream. DMs are open!',
    mood: 'neutral',
  },
];

export default function Dashboard12() {
  const { t } = useTranslation();
  const { direction } = useAppContext();
  const isRTL = direction === 'rtl';

  return (
    <div className="dashboard-12 flex min-h-screen bg-background">
      <DashboardSidebar theme="royal" />

      <main className="relative flex-1 overflow-x-hidden bg-gradient-to-br from-purple-600/10 via-background to-pink-500/10">
        <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur-xl">
          <div className="flex flex-col gap-4 px-6 py-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <Badge variant="secondary" className="w-fit rounded-full bg-gradient-to-r from-fuchsia-500/20 to-indigo-500/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-fuchsia-600">
                {t('socialMedia')}
              </Badge>
              <h1 className="bg-gradient-to-r from-fuchsia-500 via-purple-500 to-sky-500 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
                {direction === 'rtl' ? 'استوديو تفاعل الجمهور' : 'Audience pulse studio'}
              </h1>
              <p className="text-sm text-muted-foreground">
                {direction === 'rtl'
                  ? 'راقب القنوات الاجتماعية، والمجتمع الإبداعي، ومحتوى العروض المباشرة عبر لوحة واحدة.'
                  : 'Track social channels, creator collaborations, and live campaign health from a single studio.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="outline" size="sm" className="rounded-full border-fuchsia-300/60 text-fuchsia-500">
                <Camera className="h-4 w-4" />
                <span className={cn('ml-2 text-sm font-medium', isRTL && 'ml-0 mr-2')}>
                  {direction === 'rtl' ? 'معاينة القصص' : 'Story preview'}
                </span>
              </Button>
              <Button size="sm" className="rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-500 text-white">
                <Sparkles className="h-4 w-4" />
                <span className={cn('ml-2 text-sm font-medium', isRTL && 'ml-0 mr-2')}>
                  {direction === 'rtl' ? 'إطلاق حملة' : 'Launch campaign'}
                </span>
              </Button>
            </div>
          </div>
        </header>

        <section className="space-y-8 px-6 py-8">
          <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
            <Card className="overflow-hidden border-none bg-background/90 shadow-lg shadow-fuchsia-500/10">
              <CardHeader className="border-b border-border/60">
                <CardTitle className="flex items-center justify-between text-base">
                  <span>{direction === 'rtl' ? 'قنوات المشاركة المباشرة' : 'Live engagement by channel'}</span>
                  <Badge variant="outline" className="rounded-full border-transparent bg-fuchsia-500/10 px-3 py-1 text-xs text-fuchsia-500">
                    {direction === 'rtl' ? 'آخر 60 دقيقة' : 'Last 60 mins'}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
                <div className="grid gap-3 text-sm">
                  {realtimeMentions.map((channel) => (
                    <div key={channel.label} className="rounded-2xl border border-border/50 bg-gradient-to-r from-fuchsia-500/5 to-purple-500/5 p-4">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{channel.label}</span>
                        <span className="text-xs text-muted-foreground">{direction === 'rtl' ? 'ذكر' : 'Mentions'}</span>
                      </div>
                      <div className="mt-3 h-2 rounded-full bg-muted/40">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-500"
                          style={{ width: `${Math.min(100, channel.value / 14)}%` }}
                        />
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {direction === 'rtl'
                          ? `${channel.value.toLocaleString()} تفاعل مباشر`
                          : `${channel.value.toLocaleString()} live interactions`}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-3 rounded-2xl border border-border/50 bg-background/90 p-4">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-muted-foreground">
                    <span>{direction === 'rtl' ? 'النبض العام' : 'Audience pulse'}</span>
                    <Activity className="h-3.5 w-3.5 text-fuchsia-500" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{direction === 'rtl' ? 'معدل التفاعل' : 'Engagement rate'}</p>
                      <p className="text-3xl font-semibold text-fuchsia-500">8.4%</p>
                    </div>
                    <div className="text-right text-xs text-muted-foreground">
                      <p>{direction === 'rtl' ? 'ملحمة الحملة' : 'Campaign arc'}</p>
                      <p className="mt-2 rounded-full bg-fuchsia-500/10 px-2 py-1 text-fuchsia-500">+12.3%</p>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-gradient-to-r from-purple-500/15 to-fuchsia-500/15 p-3">
                      <p className="text-muted-foreground">{direction === 'rtl' ? 'متابعون جدد' : 'New followers'}</p>
                      <p className="mt-2 text-lg font-semibold text-purple-500">+2,430</p>
                    </div>
                    <div className="rounded-xl bg-gradient-to-r from-sky-500/15 to-purple-500/15 p-3">
                      <p className="text-muted-foreground">{direction === 'rtl' ? 'معدل التحويل' : 'Conversion rate'}</p>
                      <p className="mt-2 text-lg font-semibold text-sky-500">4.2%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none bg-background/80">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Users className="h-4 w-4 text-fuchsia-500" />
                  {direction === 'rtl' ? 'المجتمع المباشر' : 'Community live feed'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {communityFeed.map((item) => (
                  <div key={item.author} className="rounded-2xl border border-border/60 bg-muted/40 p-4">
                    <div className="flex items-center justify-between text-sm font-semibold">
                      <span>{item.author}</span>
                      <span className="text-xs text-muted-foreground">{item.handle}</span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{item.excerpt}</p>
                    <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                      <Heart className="h-3.5 w-3.5" />
                      <span>{direction === 'rtl' ? 'ردود الفعل الإيجابية 68%' : 'Positive reactions 68%'}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <Card className="overflow-hidden border-none bg-gradient-to-r from-fuchsia-500/10 to-purple-500/10">
              <CardHeader className="border-b border-border/40">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Sparkles className="h-4 w-4 text-fuchsia-500" />
                  {direction === 'rtl' ? 'سلسلة القصص' : 'Spotlight stories'}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-3">
                {spotlightStories.map((story) => (
                  <div key={story.titleEn} className="flex flex-col gap-3 rounded-2xl border border-border/40 bg-background/80 p-4">
                    <Badge variant="outline" className="w-fit rounded-full border-transparent bg-fuchsia-500/15 text-xs text-fuchsia-500">
                      {direction === 'rtl' ? story.titleAr : story.titleEn}
                    </Badge>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {direction === 'rtl' ? 'الأداء المباشر' : 'Live performance'}
                      </p>
                      <p className="mt-1 text-lg font-semibold text-fuchsia-500">{story.metric}</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Share2 className="h-3.5 w-3.5" />
                      <span>{story.pulse}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-none bg-background/85">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <MessageCircle className="h-4 w-4 text-purple-500" />
                  {direction === 'rtl' ? 'المعامل' : 'Creator lab queue'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[direction === 'rtl' ? 'جلسة أسئلة وأجوبة مباشرة' : 'Live AMA', direction === 'rtl' ? 'استطلاع الجمهور' : 'Audience poll', direction === 'rtl' ? 'محتوى خلف الكواليس' : 'Behind the scenes']
                  .map((item, index) => (
                    <button
                      key={item}
                      type="button"
                      className="flex items-center justify-between rounded-2xl border border-border/50 bg-muted/40 px-4 py-3 text-sm font-semibold transition-colors hover:border-fuchsia-400/60 hover:bg-fuchsia-500/10"
                    >
                      <span>{item}</span>
                      <Badge variant="outline" className="rounded-full border-transparent px-2 py-1 text-xs text-muted-foreground">
                        {direction === 'rtl' ? `الساعة ${index + 1}` : `Hour ${index + 1}`}
                      </Badge>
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
