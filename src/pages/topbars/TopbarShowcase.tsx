import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { TopbarCard } from "@/components/navs/TopbarCard";
import CodeBlock from "@/components/shared/CodeBlock";
import { Button } from "@/components/ui/button";
import { TOPBAR_SHOWCASE } from "@/data/showcase";
import { useLanguage } from "@/contexts/LanguageContext";

const TopbarShowcase = () => {
  const { topbarId } = useParams<{ topbarId: string }>();
  const topbar = TOPBAR_SHOWCASE.find((item) => item.id === topbarId);
  const { language } = useLanguage();
  const hasCode = Boolean(topbar?.code);
  const [viewMode, setViewMode] = useState<"preview" | "code">("preview");

  useEffect(() => {
    setViewMode("preview");
  }, [topbarId]);

  if (!topbar) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 bg-background text-foreground">
        <p className="text-lg font-semibold">{language === "ar" ? "لم يتم العثور على الشريط العلوي" : "Topbar not found"}</p>
        <Button variant="outline" asChild>
          <Link to="/">{language === "ar" ? "العودة إلى المعرض" : "Back to showcase"}</Link>
        </Button>
      </div>
    );
  }

  const titleText = topbar.title[language] ?? topbar.title.en;
  const descriptionText = topbar.description[language] ?? topbar.description.en;
  const previewLabel = language === "ar" ? "التصميم" : "Preview";
  const codeLabel = language === "ar" ? "الشيفرة" : "Code";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-12">
        <header className="space-y-4">
          <Button variant="outline" size="sm" asChild>
            <Link to="/">{language === "ar" ? "عودة" : "Back"}</Link>
          </Button>
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold sm:text-4xl">{titleText}</h1>
            <p className="text-base text-muted-foreground">{descriptionText}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant={viewMode === "preview" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("preview")}
            >
              {previewLabel}
            </Button>
            {hasCode ? (
              <Button
                type="button"
                variant={viewMode === "code" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("code")}
              >
                {codeLabel}
              </Button>
            ) : null}
          </div>
        </header>

        <div className="space-y-6">
          {viewMode === "preview" ? <TopbarCard {...topbar} /> : null}
          {viewMode === "code" && topbar.code ? (
            <CodeBlock code={topbar.code} fileName={`${topbar.id}.tsx`} />
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default TopbarShowcase;
