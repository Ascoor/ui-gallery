import type { FC } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import type { NavPreview } from "@/data/showcase";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import { SIDEBAR_PREVIEW_REGISTRY } from "@/components/navs/SidebarPreviewRegistry";

const variantLabel: Record<NavPreview["variant"], { en: string; ar: string }> = {
  glass: { en: "Glass", ar: "زجاجي" },
  minimal: { en: "Minimal", ar: "مبسّط" },
  icons: { en: "Icon Rail", ar: "مسار أيقونات" },
  accent: { en: "Accent", ar: "متدرج" },
  compact: { en: "Compact", ar: "مكثّف" },
};

export const SidebarCard: FC<NavPreview> = ({ id, title, description, variant, route }) => {
  const { language } = useLanguage();
  const direction = language === "ar" ? "rtl" : "ltr";
  const registryEntry = SIDEBAR_PREVIEW_REGISTRY[id];

  const titleText = title[language] ?? title.en;
  const descriptionText = description[language] ?? description.en;
  const viewLabel = language === "ar" ? "عرض الشريط" : "View Sidebar";
  const variantText = variantLabel[variant]?.[language] ?? variantLabel[variant].en;

  return (
    <article className="flex h-full flex-col gap-4">
      <div className="flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-border/60 bg-card/80 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
        <div className="flex items-center justify-between px-5 pt-5 text-[0.65rem] uppercase tracking-[0.35em] text-muted-foreground">
          <span>{variantText}</span>
          <span className="rounded-full bg-muted/60 px-2 py-1 text-[0.55rem] text-muted-foreground/80">
            {language === "ar" ? "معرض" : "Gallery"}
          </span>
        </div>
        <div className="px-5">
          <div className="overflow-hidden rounded-[1.5rem] border border-border/60 bg-background/80">
            {registryEntry ? (
              registryEntry.render({ direction, theme: "light", mode: "card" })
            ) : (
              <div className="flex h-40 items-center justify-center bg-muted/40 text-xs text-muted-foreground">
                {language === "ar" ? "معاينة غير متوفرة" : "Preview not available"}
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 px-5 pb-5">
          <div className="space-y-1">
            <h3 className="text-lg font-semibold text-foreground">{titleText}</h3>
            <p className="text-sm text-muted-foreground">{descriptionText}</p>
          </div>
          <div className="mt-auto flex flex-wrap items-center gap-2">
            <Button size="sm" className="rounded-full" asChild>
              <Link to={route}>
                {viewLabel}
                <ArrowRight className="ml-2 h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default SidebarCard;
