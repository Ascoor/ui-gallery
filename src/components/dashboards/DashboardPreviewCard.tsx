import type { FC } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import type { DashboardPreview } from "@/data/showcase";
import { useLanguage } from "@/contexts/LanguageContext";
import { DashboardThumbnail } from "@/components/dashboards/DashboardThumbnail";

export const DashboardPreviewCard: FC<DashboardPreview> = ({ id, title, description, route, accentClass }) => {
  const { language } = useLanguage();

  const titleText = title[language] ?? title.en;
  const descriptionText = description[language] ?? description.en;
  const viewLabel = language === "ar" ? "عرض اللوحة" : "Open Dashboard";

  return (
    <article className="flex h-full flex-col gap-4">
      <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card/80 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
        <div className="relative h-40 w-full overflow-hidden border-b border-border/60 bg-muted/40">
          <DashboardThumbnail id={id} accentClass={accentClass} direction={language === "ar" ? "rtl" : "ltr"} />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">{titleText}</h3>
            <p className="text-sm text-muted-foreground">{descriptionText}</p>
          </div>
          <div className="mt-auto flex flex-wrap items-center gap-2">
            <Button size="sm" className="rounded-full" asChild>
              <Link to={route}>
                {viewLabel}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default DashboardPreviewCard;
