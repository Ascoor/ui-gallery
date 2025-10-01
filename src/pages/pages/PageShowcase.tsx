import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { PagePreviewCard } from "@/components/pages/PagePreviewCard";
import CodeBlock from "@/components/shared/CodeBlock";
import { Button } from "@/components/ui/button";
import { PAGE_SHOWCASE } from "@/data/showcase";
import { useLanguage } from "@/contexts/LanguageContext";

const PageShowcase = () => {
  const { pageId } = useParams<{ pageId: string }>();
  const page = PAGE_SHOWCASE.find((item) => item.id === pageId);
  const { language } = useLanguage();
  const hasCode = Boolean(page?.code);
  const [viewMode, setViewMode] = useState<"preview" | "code">("preview");

  useEffect(() => {
    setViewMode("preview");
  }, [pageId]);

  if (!page) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 bg-background text-foreground">
        <p className="text-lg font-semibold">{language === "ar" ? "لم يتم العثور على الصفحة" : "Page demo not found"}</p>
        <Button variant="outline" asChild>
          <Link to="/">{language === "ar" ? "العودة إلى المعرض" : "Back to showcase"}</Link>
        </Button>
      </div>
    );
  }

  const titleText = page.title[language] ?? page.title.en;
  const descriptionText = page.description[language] ?? page.description.en;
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
          {viewMode === "preview" ? <PagePreviewCard {...page} /> : null}
          {viewMode === "code" && page.code ? (
            <CodeBlock code={page.code} fileName={`${page.id}.tsx`} />
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default PageShowcase;
