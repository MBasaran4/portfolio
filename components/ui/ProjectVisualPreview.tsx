import * as React from "react";
import { Layers, Activity, Binary, Terminal } from "lucide-react";

interface ProjectVisualPreviewProps {
  type: "code" | "architecture" | "signal" | "masaport";
  title: string;
  badgeText?: string;
  schematicText?: string;
  illustrativeText?: string;
  gamePreviewBadge?: string;
  gamePreviewCaption?: string;
}

export function ProjectVisualPreview({
  type,
  title,
  badgeText = "Technical Preview",
  schematicText = "Architectural Schematic",
  illustrativeText = "Illustrative Preview",
  gamePreviewBadge = "Game Preview",
  gamePreviewCaption = "Illustrative game preview",
}: ProjectVisualPreviewProps) {
  return (
    <div className="w-full h-full min-h-[260px] sm:min-h-[320px] rounded-sm bg-[#0d121c] border border-[rgba(6,182,212,0.15)] flex flex-col justify-between p-4 sm:p-6 relative overflow-hidden font-mono select-none group">
      {/* Decorative ambient corner glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[rgba(6,182,212,0.06)] rounded-full blur-2xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.06)] pb-3 z-10">
        <div className="flex items-center gap-2 text-xs text-[#94a3b8]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/60 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/60 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/60 inline-block" />
          <span className="ml-2 text-[11px] text-[#64748b]">
            sys://{title.toLowerCase().replace(/\s+/g, "-")}
          </span>
        </div>
        <span className="text-[10px] text-[#06b6d4] tracking-widest uppercase bg-[rgba(6,182,212,0.08)] px-2 py-0.5 rounded border border-[rgba(6,182,212,0.2)]">
          {type === "masaport" ? gamePreviewBadge : badgeText}
        </span>
      </div>

      {/* Center Graphic based on project type */}
      <div className="my-auto py-6 flex flex-col items-center justify-center z-10">
        {type === "masaport" && (
          <svg
            data-masaport-illustration=""
            role="img"
            aria-label={gamePreviewCaption}
            className="w-full max-w-[360px] h-auto"
            viewBox="0 0 370 210"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* An abstract tabletop, not a screenshot of any particular game. */}
            <path d="M185 12 350 93 185 178 20 93Z" stroke="#06b6d4" strokeOpacity=".12" strokeDasharray="4 6" />
            <path d="M185 30 332 101 185 180 38 101Z" fill="#090b10" stroke="#14b8a6" strokeOpacity=".35" />
            <path d="M38 93 185 168 332 93v8l-147 79L38 101Z" fill="#142e29" stroke="#d8b477" strokeOpacity=".75" />
            <path d="M185 22 332 93 185 168 38 93Z" fill="#18342e" stroke="#d8b477" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="m111 57 147 72m0-72-147 72M75 75l147 74m0-109L75 112m220-37-147 74m0-109 147 72" stroke="#a8d7cb" strokeOpacity=".21" strokeWidth="1" />
            <path d="M185 35 304 93 185 155 66 93Z" stroke="#d8b477" strokeOpacity=".36" strokeDasharray="4 5" />
            {/* Property towers */}
            <path d="m94 89 19-9 18 9-18 10Z" fill="#d8b477" fillOpacity=".95" />
            <path d="M94 89v22l19 10V99Zm37 0v22l-18 10V99Z" fill="#39685a" stroke="#d8b477" strokeOpacity=".52" />
            <path d="m116 65 19-9 18 9-18 10Z" fill="#f1d9a8" />
            <path d="M116 65v34l19 10V75Z" fill="#416e5e" stroke="#d8b477" strokeOpacity=".55" />
            <path d="M153 65v34l-18 10V75Z" fill="#285146" stroke="#d8b477" strokeOpacity=".55" />
            <path d="m121 78 8 4m-8 4 8 4m-8 4 8 4m11-17 8-4m-8 12 8-4m-8 12 8-4" stroke="#d8b477" strokeOpacity=".75" strokeWidth="1.5" />
            {/* Tile games */}
            <g transform="translate(238 64) rotate(-18)">
              <rect x="0" y="3" width="25" height="35" rx="3" fill="#97703d" />
              <rect width="25" height="35" rx="3" fill="#f4e8cc" stroke="#d8b477" />
              <path d="M8 9h9l-7 15" stroke="#9b5345" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <g transform="translate(264 72) rotate(12)">
              <rect x="0" y="3" width="25" height="35" rx="3" fill="#97703d" />
              <rect width="25" height="35" rx="3" fill="#f4e8cc" stroke="#d8b477" />
              <path d="M8 9h9l-7 15" stroke="#335979" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            {/* A die and a pawn for tabletop play. */}
            <g stroke="#d8b477" strokeLinejoin="round">
              <path d="m159 113 21-11 21 11-21 12Z" fill="#f4e8cc" />
              <path d="M159 113v21l21 12v-21Z" fill="#c6ab7c" />
              <path d="M201 113v21l-21 12v-21Z" fill="#9f8050" />
            </g>
            <g fill="#284b40">
              <circle cx="180" cy="113" r="2.3" />
              <circle cx="166" cy="124" r="2" /><circle cx="174" cy="135" r="2" />
              <circle cx="190" cy="127" r="2" />
            </g>
            <g transform="translate(227 117)">
              <ellipse cx="0" cy="20" rx="17" ry="7" fill="#10151b" fillOpacity=".8" />
              <path d="M-12 17Q-11 9-4 2v-6h8v6q7 7 8 15Q0 26-12 17Z" fill="#70a49a" stroke="#a8d7cb" strokeWidth="1.2" />
              <circle cy="-8" r="7" fill="#a8d7cb" stroke="#d3e5d5" strokeWidth="1.2" />
            </g>
            {/* Small technical registration marks echo the portfolio's other previews. */}
            <path d="M25 28h15m-15 0v15m320-15h-15m15 0v15M25 182h15m-15 0v-15m320 15h-15m15 0v-15" stroke="#06b6d4" strokeOpacity=".42" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
        )}

        {type === "code" && (
          <div className="w-full max-w-sm space-y-2 text-[11px] text-[#94a3b8] leading-relaxed bg-[#090b10]/90 p-4 rounded border border-[rgba(6,182,212,0.1)]">
            <div className="flex items-center gap-2 text-[#06b6d4] pb-1 border-b border-[rgba(255,255,255,0.04)]">
              <Terminal className="w-3.5 h-3.5" />
              <span>calculator.module.ts</span>
            </div>
            <p className="text-[#64748b]">
              {"// Modular calculation engine interface"}
            </p>
            <p className="text-[#00f5d4]">
              <span className="text-[#06b6d4]">export interface</span> CalculatorUnit{" "}
              {"{"}
            </p>
            <p className="pl-4 text-[#94a3b8]">
              id: <span className="text-[#38bdf8]">string</span>;
            </p>
            <p className="pl-4 text-[#94a3b8]">
              compute: (input: <span className="text-[#38bdf8]">TInput</span>) =&gt;{" "}
              <span className="text-[#38bdf8]">TResult</span>;
            </p>
            <p className="pl-4 text-[#94a3b8]">
              i18nBundle:{" "}
              <span className="text-[#38bdf8]">Record&lt;string, string&gt;</span>;
            </p>
            <p className="text-[#00f5d4]">{"}"}</p>
          </div>
        )}

        {type === "architecture" && (
          <div className="w-full max-w-md flex flex-col items-center gap-3">
            <div className="grid grid-cols-3 gap-2 w-full text-center text-[10px]">
              <div className="p-2.5 rounded bg-[#090b10] border border-[rgba(6,182,212,0.2)] text-[#06b6d4]">
                <Layers className="w-3.5 h-3.5 mx-auto mb-1 text-[#06b6d4]" />
                Agent Pipeline
              </div>
              <div className="p-2.5 rounded bg-[#090b10] border border-[rgba(0,245,212,0.25)] text-[#00f5d4]">
                <Binary className="w-3.5 h-3.5 mx-auto mb-1 text-[#00f5d4]" />
                Security Harness
              </div>
              <div className="p-2.5 rounded bg-[#090b10] border border-[rgba(20,184,166,0.2)] text-[#14b8a6]">
                <Activity className="w-3.5 h-3.5 mx-auto mb-1 text-[#14b8a6]" />
                CI/CD Gate
              </div>
            </div>
            <div className="w-full px-4 py-2 rounded bg-[#090b10]/60 border border-[rgba(255,255,255,0.05)] text-[10px] text-[#64748b] text-center">
              Reliability Benchmarking &amp; Evaluation Matrix
            </div>
          </div>
        )}

        {type === "signal" && (
          <div className="w-full max-w-sm flex flex-col items-center gap-2">
            {/* SVG Acoustic Signal Waves */}
            <div className="w-full h-16 bg-[#090b10] rounded border border-[rgba(6,182,212,0.15)] flex items-center px-2 relative overflow-hidden">
              <svg
                className="w-full h-12 text-[#06b6d4]"
                viewBox="0 0 300 50"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,25 Q15,5 30,25 T60,25 T90,42 T120,8 T150,38 T180,12 T210,32 T240,18 T270,28 T300,25"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M0,25 Q15,18 30,25 T60,10 T90,32 T120,20 T150,28 T180,22 T210,26 T240,24 T270,25 T300,25"
                  stroke="#00f5d4"
                  strokeWidth="1"
                  strokeOpacity="0.4"
                />
              </svg>
            </div>
            <div className="flex items-center justify-between w-full text-[10px] text-[#64748b]">
              <span>MFCC Feature Extraction</span>
              <span className="text-[#06b6d4]">Acoustic Classifier</span>
            </div>
          </div>
        )}
      </div>

      {/* Footer disclaimer */}
      <div className="pt-2 border-t border-[rgba(255,255,255,0.04)] flex items-center justify-between text-[10px] text-[#64748b] z-10">
        {type === "masaport" ? (
          <span>{gamePreviewCaption}</span>
        ) : (
          <>
            <span>{schematicText}</span>
            <span>{illustrativeText}</span>
          </>
        )}
      </div>
    </div>
  );
}
