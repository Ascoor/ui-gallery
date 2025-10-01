import type { FC } from "react";
import { ArrowRight, Bell, ChevronDown, Command, Search } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import type { NavPreview } from "@/data/showcase";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const baseClasses = "grid h-full gap-3 rounded-3xl border border-border/60 p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl";

export const TopbarCard: FC<NavPreview> = ({ id, title, description, accentClass }) => {
  const { language } = useLanguage();

  const titleText = title[language] ?? title.en;
  const descriptionText = description[language] ?? description.en;
  const viewLabel = language === "ar" ? "عرض الشريط العلوي" : "View Topbar";

  return (
    <article className="flex h-full flex-col gap-4">
      <div className={cn(baseClasses)}>
        <div className={cn('rounded-2xl bg-gradient-to-r p-4 text-foreground', accentClass)}>
          <div className="flex items-center justify-between text-sm font-medium">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em]">
              {titleText}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-background/70 px-3 py-1 text-[0.7rem] font-medium">
              {language === "ar" ? "إجراءات سريعة" : "Quick Actions"}
              <Command className="h-3.5 w-3.5" />
            </span>
          </div>
          <p className="mt-3 text-xs opacity-80">{descriptionText}</p>
        </div>

        <div className="flex flex-col gap-2 rounded-2xl border border-border/60 bg-card/80 px-4 py-3">
          <div className="flex items-center justify-between gap-3 text-sm">
            <div className="inline-flex items-center gap-3">
              <span className="font-semibold">{language === "ar" ? "المنتج" : "Product"}</span>
              <span className="text-muted-foreground">{language === "ar" ? "مساحة العمل" : "Workspace"}</span>
              <ChevronDown className="h-3 w-3" />
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-2 rounded-full border border-border/60 px-3 py-1 text-xs text-muted-foreground md:inline-flex">
                <Search className="h-3.5 w-3.5" />
                {language === "ar" ? "بحث" : "Search"}
              </div>
              <button
                type="button"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:text-foreground"
                aria-label={language === "ar" ? "تنبيهات" : "Notifications"}
              >
                <Bell className="h-4 w-4" />
              </button>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-primary-foreground">
                UX
              </div>
            </div>
          </div>
          <div className="grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
            <div className="rounded-xl border border-border/60 bg-background/70 px-3 py-2">{language === "ar" ? "عرض الخط الزمني" : "Timeline view"}</div>
            <div className="rounded-xl border border-border/60 bg-background/70 px-3 py-2">{language === "ar" ? "لوحة الأوامر" : "Command palette"}</div>
            <div className="rounded-xl border border-border/60 bg-background/70 px-3 py-2">{language === "ar" ? "تغيير الفريق" : "Team switcher"}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" className="rounded-full" asChild>
            <Link to={`/topbars/${id}`}>
              {viewLabel}
              <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
};

export default TopbarCard;
