import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  fileName?: string;
  className?: string;
}

export const CodeBlock = ({ code, fileName = "snippet.tsx", className }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error("Failed to copy code", error);
    }
  };

  const downloadHref = `data:text/plain;charset=utf-8,${encodeURIComponent(code)}`;

  return (
    <div className={cn("space-y-3 rounded-2xl border border-border/60 bg-slate-950 text-emerald-400", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/70">
        <span>{fileName}</span>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 px-2 text-xs text-white/80 hover:text-white"
            onClick={handleCopy}
          >
            {copied ? (
              <span className="inline-flex items-center gap-1">
                <Check className="h-3.5 w-3.5" /> Copied
              </span>
            ) : (
              <span className="inline-flex items-center gap-1">
                <Copy className="h-3.5 w-3.5" /> Copy
              </span>
            )}
          </Button>
          <a
            href={downloadHref}
            download={fileName}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-white/20 px-2 text-xs text-white/80 transition-colors hover:border-white/40 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" /> Download
          </a>
        </div>
      </div>
      <pre className="overflow-x-auto px-4 pb-4 text-[0.75rem] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
