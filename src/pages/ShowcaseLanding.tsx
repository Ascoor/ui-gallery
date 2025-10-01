import { ArrowRight, Sparkles } from "lucide-react";
import type { FC } from "react";
import { Link } from "react-router-dom";

import { DashboardPreviewCard } from "@/components/dashboards/DashboardPreviewCard";
import { SidebarCard } from "@/components/navs/SidebarCard";
import { TopbarCard } from "@/components/navs/TopbarCard";
import { PagePreviewCard } from "@/components/pages/PagePreviewCard";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/shared/LanguageToggle";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import {
  DASHBOARD_PREVIEWS,
  PAGE_SHOWCASE,
  SIDEBAR_SHOWCASE,
  TOPBAR_SHOWCASE,
} from "@/data/showcase";

const SectionHeader: FC<{ title: string; subtitle: string; eyebrow?: string }> = ({ title, subtitle, eyebrow }) => (
  <header className="space-y-3 text-center sm:text-left">
    {eyebrow ? (
      <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">
        {eyebrow}
      </span>
    ) : null}
    <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
    <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">{subtitle}</p>
  </header>
);

const ShowcaseLanding: FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">DS</span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold uppercase tracking-[0.35em]">Showcase</span>
              <span className="text-xs text-muted-foreground">Dashboards · Navigation · Pages</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-24 pt-16">
        <section className="relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-10 shadow-2xl sm:p-16">
          <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-bl from-primary/15 via-secondary/10 to-transparent blur-3xl sm:block" />
          <div className="relative flex flex-col gap-6 max-w-2xl">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Dashboard Showcase
            </span>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              Build premium product experiences faster with curated UI systems.
            </h1>
            <p className="text-base text-muted-foreground sm:text-lg">
              Explore 25 professional dashboards, top-tier navigation shells, and high-impact pages crafted for modern SaaS teams. Every layout is responsive, RTL-friendly, and theme aware.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" className="rounded-full px-7 py-6 text-base">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-7 py-6 text-base" asChild>
                <a href="#dashboards">Browse Library</a>
              </Button>
            </div>
          </div>
        </section>

        <section id="dashboards" className="space-y-8">
          <SectionHeader
            eyebrow="Dashboards"
            title="Professional Dashboards"
            subtitle="A curated collection of 25 dashboard blueprints across analytics, operations, ecommerce, and more."
          />
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
            {DASHBOARD_PREVIEWS.slice(0, 10).map((item) => (
              <DashboardPreviewCard key={item.id} {...item} />
            ))}
          </div>
        </section>

        <section id="navigation" className="space-y-12">
          <SectionHeader
            eyebrow="Navigation"
            title="Sidebars & Topbars Showcase"
            subtitle="Combine vertical navigation systems with expressive topbars to orchestrate rich application shells."
          />
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground sm:text-xl">Sidebar Examples</h3>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {SIDEBAR_SHOWCASE.map((sidebar) => (
                  <SidebarCard key={sidebar.id} {...sidebar} />
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground sm:text-xl">Topbar Examples</h3>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {TOPBAR_SHOWCASE.map((topbar) => (
                  <TopbarCard key={topbar.id} {...topbar} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="pages" className="space-y-8">
          <SectionHeader
            eyebrow="Pages"
            title="Most Requested Pages"
            subtitle="Drop-in experiences for table-heavy admin views, collaborative homepages, analytics narratives, and modern auth flows."
          />
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {PAGE_SHOWCASE.map((page) => (
              <PagePreviewCard key={page.id} {...page} />
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 bg-background/90">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 Dashboard Showcase. Built with React, TypeScript, and Tailwind CSS.</p>
          <div className="flex items-center gap-4">
            <a className="hover:text-foreground" href="https://github.com" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="hover:text-foreground" href="mailto:design@showcase.dev">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ShowcaseLanding;
