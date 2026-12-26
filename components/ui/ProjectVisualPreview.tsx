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
{/* Isometric game system: dark blueprint surfaces and portfolio-native accents. */}
            <path d="M185 13 351 94 185 181 19 94Z" stroke="#06b6d4" strokeOpacity=".18" strokeDasharray="3 6" />
            <path d="M185 34 337 108 185 189 33 108Z" fill="#090b10" stroke="#06b6d4" strokeOpacity=".35" />
            <path d="M33 98 185 178 337 98v10l-152 81L33 108Z" fill="#101e2e" stroke="#06b6d4" strokeOpacity=".6" strokeLinejoin="round" />
            <path d="M185 24 337 98 185 178 33 98Z" fill="#122331" stroke="#06b6d4" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M185 38 310 98 185 164 60 98Z" stroke="#06b6d4" strokeOpacity=".35" strokeDasharray="4 4" />
            <path d="m71 79 152 80m-114-98 152 79m-114-97 152 79m-152-79L71 118m114-94L33 98m190-55L109 139m152-78-114 97m152-79-114 99" stroke="#38bdf8" strokeOpacity=".12" strokeWidth="1" />
            {/* Four connection points suggest a shared multiplayer table, not a product screenshot. */}
            <g stroke="#06b6d4" strokeWidth="1.1" strokeLinecap="round">
              <path d="M185 24V12m152 86h18m-170 80v18M33 98H15" strokeDasharray="2 3" strokeOpacity=".7" />
              <g fill="#0d121c">
                <circle cx="185" cy="9" r="4" /><circle cx="358" cy="98" r="4" />
                <circle cx="185" cy="200" r="4" /><circle cx="12" cy="98" r="4" />
              </g>
              <g fill="#00f5d4" stroke="none">
                <circle cx="185" cy="9" r="1.7" /><circle cx="358" cy="98" r="1.7" />
                <circle cx="185" cy="200" r="1.7" /><circle cx="12" cy="98" r="1.7" />
              </g>
            </g>
            {/* Property towers — two unfolded wireframe volumes. */}
            <g stroke="#06b6d4" strokeLinejoin="round" strokeWidth="1.25">
              <path d="m89 89 19-10 19 10-19 10Z" fill="#1c394a" />
              <path d="M89 89v29l19 10V99Z" fill="#132739" />
              <path d="M127 89v29l-19 10V99Z" fill="#10202e" />
              <path d="m112 61 21-11 22 11-22 12Z" fill="#214657" stroke="#00f5d4" />
              <path d="M112 61v46l21 11V73Z" fill="#153245" />
              <path d="M155 61v46l-22 11V73Z" fill="#112633" />
              <path d="m94 101 9 5m-9 4 9 5m14-43 10 5m-10 6 10 5m-10 6 10 5m12-22 10-5m-10 16 10-5m-10 16 10-5" stroke="#00f5d4" strokeOpacity=".66" strokeWidth="1.35" />
            </g>
            {/* Paired Okey tiles in the same navy/cyan blueprint language. */}
            <g transform="translate(235 60) rotate(-17)" stroke="#06b6d4" strokeWidth="1.3">
              <rect x="0" y="3" width="26" height="37" rx="3" fill="#101d2b" />
              <rect width="26" height="37" rx="3" fill="#173244" />
              <path d="M8 9h10L10 25" stroke="#00f5d4" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="13" cy="30" r="1.35" fill="#00f5d4" stroke="none" />
            </g>
            <g transform="translate(265 71) rotate(12)" stroke="#06b6d4" strokeWidth="1.3">
              <rect x="0" y="3" width="26" height="37" rx="3" fill="#101d2b" />
              <rect width="26" height="37" rx="3" fill="#173244" />
              <path d="M8 9h10L10 25" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="13" cy="30" r="1.35" fill="#38bdf8" stroke="none" />
            </g>
            {/* Die and player piece: cool dimensional edges instead of gold illustrations. */}
            <g stroke="#06b6d4" strokeWidth="1.25" strokeLinejoin="round">
              <path d="m157 113 22-12 22 12-22 13Z" fill="#214253" stroke="#00f5d4" />
              <path d="M157 113v24l22 12v-23Z" fill="#153244" />
              <path d="M201 113v24l-22 12v-23Z" fill="#0f2432" />
            </g>
            <g fill="#00f5d4">
              <circle cx="179" cy="113" r="2.2" />
              <circle cx="164" cy="124" r="1.9" /><circle cx="173" cy="136" r="1.9" />
              <circle cx="190" cy="132" r="1.9" />
            </g>
            <g transform="translate(230 117)" stroke="#06b6d4" strokeWidth="1.25">
              <ellipse cx="0" cy="21" rx="17" ry="7" fill="#0d121c" strokeOpacity=".46" />
              <path d="M-13 17Q-12 9-4 2v-6h8v6q8 7 9 15Q0 26-13 17Z" fill="#16394b" />
              <circle cy="-8" r="7.5" fill="#23485a" stroke="#00f5d4" />
              <path d="M-10 17Q0 23 10 17" stroke="#00f5d4" strokeOpacity=".6" />
            </g>
            {/* Registration marks, matching the other technical previews. */}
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
