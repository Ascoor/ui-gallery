import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { SidebarCard } from "@/components/navs/SidebarCard";
import CodeBlock from "@/components/shared/CodeBlock";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SIDEBAR_SHOWCASE } from "@/data/showcase";
import { useLanguage } from "@/contexts/LanguageContext";
import { SIDEBAR_PREVIEW_REGISTRY } from "@/components/navs/SidebarPreviewRegistry";
import { cn } from "@/lib/utils";

const SidebarShowcase = () => {
  const { sidebarId } = useParams<{ sidebarId: string }>();
  const sidebar = SIDEBAR_SHOWCASE.find((item) => item.id === sidebarId);
  const { language } = useLanguage();
  const hasCode = Boolean(sidebar?.code);
  const [viewMode, setViewMode] = useState<"preview" | "code">("preview");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [directionState, setDirectionState] = useState<"ltr" | "rtl">(language === "ar" ? "rtl" : "ltr");
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");

  useEffect(() => {
    setViewMode("preview");
    setTheme("light");
    setViewport("desktop");
  }, [sidebarId]);

  useEffect(() => {
    setDirectionState(language === "ar" ? "rtl" : "ltr");
  }, [language]);

  if (!sidebar) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 bg-background text-foreground">
        <p className="text-lg font-semibold">{language === "ar" ? "لم يتم العثور على الشريط الجانبي" : "Sidebar not found"}</p>
        <Button variant="outline" asChild>
          <Link to="/">{language === "ar" ? "العودة إلى المعرض" : "Back to showcase"}</Link>
        </Button>
      </div>
    );
  }

  const titleText = sidebar.title[language] ?? sidebar.title.en;
  const descriptionText = sidebar.description[language] ?? sidebar.description.en;
  const previewLabel = language === "ar" ? "التصميم" : "Preview";
  const codeLabel = language === "ar" ? "الشيفرة" : "Code";
  const registryEntry = SIDEBAR_PREVIEW_REGISTRY[sidebar.id];
  const features = registryEntry?.features ?? [];
  const featureTextClass = theme === "dark" ? "text-slate-300" : "text-muted-foreground";
  const featureSectionClass = theme === "dark" ? "border-white/10 bg-slate-900/70" : "border-border/60 bg-card/70";
  const previewWidthClass =
    viewport === "desktop"
      ? "w-full"
      : viewport === "tablet"
        ? "mx-auto w-full max-w-4xl"
        : "mx-auto w-full max-w-2xl";
  const renderMode = viewport === "mobile" ? "card" : "detail";
  const registryEntry = SIDEBAR_PREVIEW_REGISTRY[sidebar.id];
  const features = registryEntry?.features ?? [];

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
        </header>

        <Tabs
          value={viewMode}
          onValueChange={(value) => setViewMode(value as "preview" | "code")}
          className="space-y-6"
        >
          <TabsList className="w-fit">
            <TabsTrigger value="preview">{previewLabel}</TabsTrigger>
            {hasCode ? <TabsTrigger value="code">{codeLabel}</TabsTrigger> : null}
          </TabsList>

          <TabsContent value="preview" className="space-y-6">
            <div className="flex flex-wrap gap-4 rounded-3xl border border-border/60 bg-card/70 p-4 text-xs font-medium uppercase tracking-[0.28em] text-muted-foreground">
              <div className="flex flex-wrap items-center gap-2">
                <span>{language === "ar" ? "الوضع" : "Theme"}</span>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={theme === "light" ? "default" : "outline"}
                    className="rounded-full"
                    onClick={() => setTheme("light")}
                  >
                    {language === "ar" ? "نهاري" : "Light"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={theme === "dark" ? "default" : "outline"}
                    className="rounded-full"
                    onClick={() => setTheme("dark")}
                  >
                    {language === "ar" ? "ليلي" : "Dark"}
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span>{language === "ar" ? "الاتجاه" : "Direction"}</span>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={directionState === "ltr" ? "default" : "outline"}
                    className="rounded-full"
                    onClick={() => setDirectionState("ltr")}
                  >
                    {language === "ar" ? "يسار→يمين" : "LTR"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={directionState === "rtl" ? "default" : "outline"}
                    className="rounded-full"
                    onClick={() => setDirectionState("rtl")}
                  >
                    {language === "ar" ? "يمين→يسار" : "RTL"}
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span>{language === "ar" ? "العرض" : "Viewport"}</span>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={viewport === "desktop" ? "default" : "outline"}
                    className="rounded-full"
                    onClick={() => setViewport("desktop")}
                  >
                    {language === "ar" ? "سطح مكتب" : "Desktop"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={viewport === "tablet" ? "default" : "outline"}
                    className="rounded-full"
                    onClick={() => setViewport("tablet")}
                  >
                    {language === "ar" ? "جهاز لوحي" : "Tablet"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={viewport === "mobile" ? "default" : "outline"}
                    className="rounded-full"
                    onClick={() => setViewport("mobile")}
                  >
                    {language === "ar" ? "هاتف" : "Mobile"}
                  </Button>
                </div>
              </div>
            </div>

            <div className={cn("transition-all duration-300", previewWidthClass)}>
              {registryEntry ? (
                <div
                  dir={directionState}
                  className={cn(
                    "overflow-hidden rounded-[2rem] p-6",
                    theme === "dark" ? "border border-white/10 bg-slate-950" : "border border-border/60 bg-background/80",
                  )}
                >
                  {registryEntry.render({ direction: directionState, theme, mode: renderMode })}
                </div>
              ) : (
                <SidebarCard {...sidebar} />
              )}
            </div>

            {features.length ? (
              <section
                dir={directionState}
                className={cn("rounded-3xl border p-6 transition-colors", featureSectionClass)}
              >
                <h2 className="text-lg font-semibold text-foreground">
                  {language === "ar" ? "الوظائف الرئيسية" : "Key capabilities"}
                </h2>
                <ul className="mt-4 grid gap-3 md:grid-cols-2">
                  {features.map((feature) => (
                    <li key={feature.en} className={cn("flex items-start gap-3 text-sm", featureTextClass)}>
                      <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                      <span>{feature[language] ?? feature.en}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </TabsContent>

          {hasCode ? (
            <TabsContent value="code">
              <CodeBlock code={sidebar.code!} fileName={`${sidebar.id}.tsx`} />
            </TabsContent>
          ) : null}
        </Tabs>
      </div>
    </div>
  );
};

export default SidebarShowcase;
