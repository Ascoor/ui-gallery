

import type { FC } from "react";
import { cn } from "@/lib/utils";

interface DashboardThumbnailProps {
  id: string;
  accentClass: string;
  direction?: "ltr" | "rtl";
}

type ThumbnailRenderer = (direction: "ltr" | "rtl") => JSX.Element;

const timelineBar = (key: string) => (
  <div
    key={key}
    className="flex flex-col gap-1 rounded-xl bg-background/80 p-2 shadow-sm shadow-black/5"
  >
    <div className="flex items-center justify-between text-[0.55rem] text-muted-foreground">
      <span className="inline-flex h-2.5 w-10 rounded-full bg-muted" />
      <span className="inline-flex h-2 w-6 rounded-full bg-muted/80" />
    </div>
    <div className="h-1.5 w-full rounded-full bg-primary/60" />
  </div>
);

const logisticsThumbnail: ThumbnailRenderer = (direction) => (
  <div
    className={cn(
      "flex h-full w-full flex-col gap-2 bg-gradient-to-br from-background via-primary/5 to-secondary/10 p-3",
      direction === "rtl" && "[direction:rtl]",
    )}
  >
    <div className="flex items-center justify-between rounded-xl bg-background/90 px-3 py-2">
      <span className="h-3 w-16 rounded-full bg-primary/40" />
      <span className="h-3 w-8 rounded-full bg-muted/70" />
    </div>
    <div className="grid flex-1 grid-cols-5 gap-2">
      <div className="col-span-3 flex flex-col gap-2 rounded-2xl bg-background/90 p-2">
        <div className="flex h-16 items-center justify-between rounded-xl bg-primary/10 px-3">
          <span className="h-3 w-16 rounded-full bg-primary/60" />
          <span className="h-3 w-10 rounded-full bg-primary/30" />
        </div>
        <div className="grid flex-1 grid-cols-2 gap-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex flex-col gap-2 rounded-xl border border-border/40 p-2">
              <span className="h-2.5 w-10 rounded-full bg-muted" />
              <div className="h-6 w-full rounded-md bg-primary/20" />
            </div>
          ))}
        </div>
      </div>
      <div className="col-span-2 flex flex-col gap-2">
        <div className="flex flex-col gap-1 rounded-2xl bg-background/90 p-2">
          <span className="h-2.5 w-14 rounded-full bg-muted" />
          <span className="h-2 w-12 rounded-full bg-muted/70" />
          <div className="mt-1 h-14 rounded-xl bg-primary/15" />
        </div>
        <div className="grid gap-2 rounded-2xl bg-background/90 p-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="h-2.5 w-10 rounded-full bg-muted" />
              <span className="h-1.5 flex-1 rounded-full bg-muted/50" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const socialThumbnail: ThumbnailRenderer = (direction) => (
  <div
    className={cn(
      "flex h-full w-full flex-col gap-2 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-indigo-500/10 p-3",
      direction === "rtl" && "[direction:rtl]",
    )}
  >
    <div className="flex items-center justify-between rounded-xl bg-background/80 px-3 py-2">
      <span className="h-3 w-16 rounded-full bg-fuchsia-400/70" />
      <span className="inline-flex items-center gap-1 rounded-full bg-background px-2 py-1 text-[0.55rem] text-muted-foreground">
        <span className="h-2 w-2 rounded-full bg-fuchsia-400" />
        <span className="h-2 w-10 rounded-full bg-muted" />
      </span>
    </div>
    <div className="grid flex-1 grid-cols-5 gap-2">
      <div className="col-span-3 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="rounded-2xl bg-background/80 p-2">
              <div className="h-16 rounded-xl bg-fuchsia-400/30" />
              <div className="mt-2 flex flex-col gap-1">
                <span className="h-2 w-12 rounded-full bg-muted" />
                <span className="h-2 w-8 rounded-full bg-muted/70" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-2xl bg-background/80 px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="h-8 w-8 rounded-full bg-gradient-to-br from-fuchsia-400 to-purple-500" />
            <div className="flex flex-col gap-1">
              <span className="h-2 w-10 rounded-full bg-muted" />
              <span className="h-2 w-6 rounded-full bg-muted/70" />
            </div>
          </div>
          <span className="h-2 w-8 rounded-full bg-muted/60" />
        </div>
      </div>
      <div className="col-span-2 flex flex-col gap-2">
        <div className="rounded-2xl bg-background/80 p-2">
          <span className="h-2.5 w-16 rounded-full bg-muted" />
          <div className="mt-2 flex flex-col gap-1">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="flex items-center gap-2 text-[0.55rem] text-muted-foreground">
                <span className="h-2.5 w-6 rounded-full bg-muted" />
                <span className="h-1.5 flex-1 rounded-full bg-muted/50" />
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-1 rounded-2xl bg-background/80 p-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex flex-col gap-1 rounded-lg bg-fuchsia-400/10 p-2">
              <span className="h-2 w-10 rounded-full bg-muted" />
              <div className="h-1.5 w-full rounded-full bg-muted/40" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const defaultThumbnail: ThumbnailRenderer = (direction) => (
  <div
    className={cn(
      "flex h-full w-full flex-col gap-2 bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-3",
      direction === "rtl" && "[direction:rtl]",
    )}
  >
    <div className="flex items-center justify-between rounded-xl bg-background/90 px-3 py-2">
      <span className="h-3 w-16 rounded-full bg-primary/50" />
      <span className="h-3 w-10 rounded-full bg-muted/70" />
    </div>
    <div className="grid flex-1 grid-cols-6 gap-2">
      <div className="col-span-4 flex flex-col gap-2">
        <div className="h-16 rounded-2xl bg-primary/15" />
        <div className="grid flex-1 grid-cols-2 gap-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="rounded-xl border border-border/40 bg-background/70 p-2">
              <div className="flex items-center justify-between text-[0.55rem]">
                <span className="h-2 w-10 rounded-full bg-muted/80" />
                <span className="h-2 w-6 rounded-full bg-muted/50" />
              </div>
              <div className="mt-2 h-6 rounded-md bg-primary/20" />
            </div>
          ))}
        </div>
      </div>
      <div className="col-span-2 flex flex-col gap-2">
        {Array.from({ length: 3 }).map((_, index) => timelineBar(index.toString()))}
      </div>
    </div>
  </div>
);

const thumbnailLookup: Record<string, ThumbnailRenderer> = {
  "dashboard-11": logisticsThumbnail,
  "dashboard-12": socialThumbnail,
};

export const DashboardThumbnail: FC<DashboardThumbnailProps> = ({ id, accentClass, direction = "ltr" }) => {
  const renderer = thumbnailLookup[id] ?? defaultThumbnail;

  return (
    <div className={cn("h-full w-full rounded-[1.5rem] border border-border/40 bg-gradient-to-br", accentClass)}>
      <div className="h-full w-full overflow-hidden rounded-[1.3rem] border border-white/20 bg-white/5 p-[6px] dark:bg-slate-950/30">
        {renderer(direction)}
      </div>
    </div>
  );
};

export default DashboardThumbnail;
