import { Link, useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import type { ComponentType } from "react";

import Dashboard1 from "@/pages/dashboards/Dashboard1";
import Dashboard2 from "@/pages/dashboards/Dashboard2";
import Dashboard3 from "@/pages/dashboards/Dashboard3";
import Dashboard4 from "@/pages/dashboards/Dashboard4";
import Dashboard5 from "@/pages/dashboards/Dashboard5";
import Dashboard6 from "@/pages/dashboards/Dashboard6";
import Dashboard7 from "@/pages/dashboards/Dashboard7";
import Dashboard8 from "@/pages/dashboards/Dashboard8";
import Dashboard9 from "@/pages/dashboards/Dashboard9";
import Dashboard10 from "@/pages/dashboards/Dashboard10";
import NotFound from "@/pages/NotFound";
import CodeBlock from "@/components/shared/CodeBlock";
import { Button } from "@/components/ui/button";
import { DASHBOARD_PREVIEWS } from "@/data/showcase";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const DASHBOARD_MAP: Record<string, ComponentType> = {
  'dashboard-1': Dashboard1,
  'dashboard-2': Dashboard2,
  'dashboard-3': Dashboard3,
  'dashboard-4': Dashboard4,
  'dashboard-5': Dashboard5,
  'dashboard-6': Dashboard6,
  'dashboard-7': Dashboard7,
  'dashboard-8': Dashboard8,
  'dashboard-9': Dashboard9,
  'dashboard-10': Dashboard10,
};

const DashboardRouter = () => {
  const { dashboardId } = useParams<{ dashboardId: string }>();
  const Component = dashboardId ? DASHBOARD_MAP[dashboardId] : undefined;
  const data = dashboardId ? DASHBOARD_PREVIEWS.find((item) => item.id === dashboardId) : undefined;
  const { language } = useLanguage();

  const titleText = data ? data.title[language] ?? data.title.en : undefined;
  const descriptionText = data ? data.description[language] ?? data.description.en : undefined;
  const previewLabel = language === "ar" ? "التصميم" : "Preview";
  const codeLabel = language === "ar" ? "الشيفرة" : "Code";
  const backLabel = language === "ar" ? "عودة" : "Back";
  const backShowcaseLabel = language === "ar" ? "العودة إلى المعرض" : "Back to showcase";
  const hasPreview = Boolean(Component);
  const code = data?.code;
  const hasCode = Boolean(code);

  if (!hasPreview && !hasCode) {
    return <NotFound />;
  }

  const headerTitle = titleText ?? (language === "ar" ? "لوحة تحكم" : "Dashboard");
  const headerDescription = descriptionText ?? (language === "ar" ? "لا تتوفر وصف مفصل" : "No detailed description available");
  const defaultMode = useMemo(() => (hasPreview ? "preview" : "code"), [hasPreview]);
  const [viewMode, setViewMode] = useState<"preview" | "code">(defaultMode);

  useEffect(() => {
    setViewMode(hasPreview ? "preview" : "code");
  }, [dashboardId, hasPreview]);

  const previewActive = viewMode === "preview" && hasPreview;
  const codeActive = viewMode === "code" && hasCode;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-12">
        <div className="space-y-3">
          <Button variant="outline" size="sm" asChild>
            <Link to="/">{backLabel}</Link>
          </Button>
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold sm:text-4xl">{headerTitle}</h1>
            <p className="text-base text-muted-foreground">{headerDescription}</p>
          </div>
          <div className="flex items-center gap-2">
            {hasPreview ? (
              <Button
                type="button"
                variant={previewActive ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("preview")}
              >
                {previewLabel}
              </Button>
            ) : null}
            {hasCode ? (
              <Button
                type="button"
                variant={codeActive ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("code")}
              >
                {codeLabel}
              </Button>
            ) : null}
          </div>
        </div>

        {data ? (
          <div className={cn('h-48 rounded-3xl border border-border/60 bg-gradient-to-br', data.accentClass)} />
        ) : null}

        <div className="space-y-6">
          {previewActive ? (
            <div className="overflow-hidden rounded-3xl border border-border/60 bg-background">
              <Component />
            </div>
          ) : null}

          {codeActive ? (
            <CodeBlock code={code!} fileName={`${data!.id}.tsx`} />
          ) : null}
        </div>

        <Button variant="outline" size="sm" asChild>
          <Link to="/">{backShowcaseLabel}</Link>
        </Button>
      </div>
    </div>
  );
};

export default DashboardRouter;
