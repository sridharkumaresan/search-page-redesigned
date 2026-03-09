import { useState, useEffect, useRef, useCallback, type ReactNode } from "react";
import {
  FileText,
  ExternalLink,
  Star,
  MoreHorizontal,
  MapPin,
  Mail,
  Building2,
  Download,
  ChevronDown,
  Filter,
  ArrowUpDown,
  FileSpreadsheet,
  Presentation,
  FileType,
  Headset,
  Globe,
  Newspaper,
  Users,
  FolderOpen,
  BookOpen,
  Calendar,
  MessageSquare,
  Wrench,
  AlertTriangle,
  RefreshCw,
  Loader2,
  SearchX,
  Search,
  Lightbulb,
  BarChart3,
  GraduationCap,
  Shirt,
  Palette,
  ThumbsUp,
  Database,
  Settings,
  Play,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

/* ─── Section Status ─── */
export type SectionStatus = "loaded" | "loading" | "slow" | "error" | "empty";

/* ─── Status priority for progressive sorting (lower = shows first) ─── */
const statusPriority: Record<SectionStatus, number> = {
  loaded: 0,
  error: 1,
  empty: 2,
  slow: 3,
  loading: 4,
};

/* ─── Color Accent Themes ─── */
interface AccentTheme {
  border: string;
  headerBg: string;
  iconBg: string;
  iconColor: string;
  countBg: string;
  countText: string;
  accentLine: string;
  viewMoreColor: string;
  viewMoreHover: string;
}

const accents: Record<string, AccentTheme> = {
  blue: {
    border: "border-[#d4e4f7]",
    headerBg: "bg-[#f0f6fd]",
    iconBg: "bg-[#dbeafe]",
    iconColor: "text-[#3b82f6]",
    countBg: "bg-[#dbeafe]",
    countText: "text-[#2563eb]",
    accentLine: "bg-[#3b82f6]",
    viewMoreColor: "text-[#2563eb]",
    viewMoreHover: "hover:text-[#1d4ed8]",
  },
  teal: {
    border: "border-[#cceceb]",
    headerBg: "bg-[#eefbfa]",
    iconBg: "bg-[#ccfbf1]",
    iconColor: "text-[#0d9488]",
    countBg: "bg-[#ccfbf1]",
    countText: "text-[#0f766e]",
    accentLine: "bg-[#14b8a6]",
    viewMoreColor: "text-[#0f766e]",
    viewMoreHover: "hover:text-[#0d9488]",
  },
  purple: {
    border: "border-[#e0d7f5]",
    headerBg: "bg-[#f5f3ff]",
    iconBg: "bg-[#ede9fe]",
    iconColor: "text-[#7c3aed]",
    countBg: "bg-[#ede9fe]",
    countText: "text-[#6d28d9]",
    accentLine: "bg-[#8b5cf6]",
    viewMoreColor: "text-[#6d28d9]",
    viewMoreHover: "hover:text-[#5b21b6]",
  },
  green: {
    border: "border-[#d1f0e0]",
    headerBg: "bg-[#ecfdf5]",
    iconBg: "bg-[#d1fae5]",
    iconColor: "text-[#059669]",
    countBg: "bg-[#d1fae5]",
    countText: "text-[#047857]",
    accentLine: "bg-[#10b981]",
    viewMoreColor: "text-[#047857]",
    viewMoreHover: "hover:text-[#065f46]",
  },
  amber: {
    border: "border-[#fde8c8]",
    headerBg: "bg-[#fffbeb]",
    iconBg: "bg-[#fef3c7]",
    iconColor: "text-[#d97706]",
    countBg: "bg-[#fef3c7]",
    countText: "text-[#b45309]",
    accentLine: "bg-[#f59e0b]",
    viewMoreColor: "text-[#b45309]",
    viewMoreHover: "hover:text-[#92400e]",
  },
  indigo: {
    border: "border-[#d5d6f2]",
    headerBg: "bg-[#eef2ff]",
    iconBg: "bg-[#e0e7ff]",
    iconColor: "text-[#4f46e5]",
    countBg: "bg-[#e0e7ff]",
    countText: "text-[#4338ca]",
    accentLine: "bg-[#6366f1]",
    viewMoreColor: "text-[#4338ca]",
    viewMoreHover: "hover:text-[#3730a3]",
  },
  slate: {
    border: "border-[#dde1e8]",
    headerBg: "bg-[#f4f6f9]",
    iconBg: "bg-[#e8ecf2]",
    iconColor: "text-[#64748b]",
    countBg: "bg-[#e8ecf2]",
    countText: "text-[#475569]",
    accentLine: "bg-[#94a3b8]",
    viewMoreColor: "text-[#475569]",
    viewMoreHover: "hover:text-[#334155]",
  },
};

/* ─── Source Chip ─── */
const sourceChipStyles: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  "IT Services":      { bg: "bg-[#eff6ff]", text: "text-[#2563eb]", border: "border-[#bfdbfe]", dot: "bg-[#3b82f6]" },
  "HR Services":      { bg: "bg-[#fdf2f8]", text: "text-[#be185d]", border: "border-[#fbcfe8]", dot: "bg-[#ec4899]" },
  "IT Support":       { bg: "bg-[#eff6ff]", text: "text-[#2563eb]", border: "border-[#bfdbfe]", dot: "bg-[#3b82f6]" },
  "Human Resources":  { bg: "bg-[#fdf2f8]", text: "text-[#be185d]", border: "border-[#fbcfe8]", dot: "bg-[#ec4899]" },
  "CDAP":             { bg: "bg-[#f0fdf4]", text: "text-[#15803d]", border: "border-[#bbf7d0]", dot: "bg-[#22c55e]" },
  "News":             { bg: "bg-[#faf5ff]", text: "text-[#7e22ce]", border: "border-[#e9d5ff]", dot: "bg-[#a855f7]" },
  "Technology":       { bg: "bg-[#f0f9ff]", text: "text-[#0369a1]", border: "border-[#bae6fd]", dot: "bg-[#0ea5e9]" },
  "Corporate News":   { bg: "bg-[#faf5ff]", text: "text-[#7e22ce]", border: "border-[#e9d5ff]", dot: "bg-[#a855f7]" },
  "People & Culture": { bg: "bg-[#fff7ed]", text: "text-[#c2410c]", border: "border-[#fed7aa]", dot: "bg-[#f97316]" },
  "Site":             { bg: "bg-[#f0fdfa]", text: "text-[#0f766e]", border: "border-[#99f6e4]", dot: "bg-[#14b8a6]" },
  "Event":            { bg: "bg-[#fefce8]", text: "text-[#a16207]", border: "border-[#fef08a]", dot: "bg-[#eab308]" },
  "Location":         { bg: "bg-[#ecfdf5]", text: "text-[#047857]", border: "border-[#a7f3d0]", dot: "bg-[#10b981]" },
  "London, UK":       { bg: "bg-[#ecfdf5]", text: "text-[#047857]", border: "border-[#a7f3d0]", dot: "bg-[#10b981]" },
  "Virtual":          { bg: "bg-[#f0f9ff]", text: "text-[#0369a1]", border: "border-[#bae6fd]", dot: "bg-[#0ea5e9]" },
  "London & Glasgow": { bg: "bg-[#f0fdfa]", text: "text-[#0f766e]", border: "border-[#99f6e4]", dot: "bg-[#14b8a6]" },
  "Colleague Direct": { bg: "bg-[#eff6ff]", text: "text-[#2563eb]", border: "border-[#bfdbfe]", dot: "bg-[#3b82f6]" },
  "ServiceNow":       { bg: "bg-[#f8fafc]", text: "text-[#475569]", border: "border-[#cbd5e1]", dot: "bg-[#64748b]" },
  "People":           { bg: "bg-[#ecfdf5]", text: "text-[#047857]", border: "border-[#a7f3d0]", dot: "bg-[#10b981]" },
};

function SourceChip({ source }: { source: string }) {
  const style = sourceChipStyles[source] || { bg: "bg-[#f4f6f9]", text: "text-[#475569]", border: "border-[#e2e8f0]", dot: "bg-[#94a3b8]" };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border ${style.bg} ${style.text} ${style.border} shrink-0`}
      style={{ fontSize: 10.5, fontWeight: 500 }}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {source}
    </span>
  );
}

/* ─── Error State ─── */
function ErrorState({ onRetry, sourceName }: { onRetry?: () => void; sourceName?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-6 sm:py-8 px-4">
      <div className="w-11 h-11 rounded-full bg-[#fef2f2] flex items-center justify-center mb-3">
        <AlertTriangle className="w-5 h-5 text-[#dc2626]" />
      </div>
      <p className="text-[#1a2b4a] mb-1 text-center" style={{ fontSize: 13.5, fontWeight: 600 }}>
        Unable to load results from this source
      </p>
      <p className="text-[#8c97a8] text-center max-w-sm mb-4" style={{ fontSize: 12.5, lineHeight: 1.5 }}>
        {sourceName
          ? `We couldn't connect to ${sourceName}. This may be a temporary issue.`
          : "Something went wrong while fetching results. Please try again."}
      </p>
      <div className="flex items-center gap-2">
        <button onClick={onRetry} className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1a2b4a] text-white hover:bg-[#0f1d33] transition-colors" style={{ fontSize: 13, fontWeight: 500 }}>
          <RefreshCw className="w-3.5 h-3.5" />Retry
        </button>
        <button className="px-4 py-2 rounded-lg text-[#6b7a90] hover:text-[#1a2b4a] hover:bg-[#f0f2f5] transition-colors border border-[#e1e5ea]" style={{ fontSize: 13, fontWeight: 500 }}>
          Report issue
        </button>
      </div>
    </div>
  );
}

/* ─── Section Empty State ─── */
function SectionEmptyState({ sourceName }: { sourceName?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-5 px-4">
      {/* Mini colorful illustration */}
      <svg width="100" height="80" viewBox="0 0 100 80" fill="none" className="mb-3">
        <rect x="18" y="22" width="64" height="44" rx="6" fill="#e0e7ff" />
        <path d="M18 28c0-3.3 2.7-6 6-6h14l6 6h34c3.3 0 6 2.7 6 6v32c0 3.3-2.7 6-6 6H24c-3.3 0-6-2.7-6-6V28z" fill="#c7d2fe" />
        <circle cx="50" cy="46" r="12" stroke="#818cf8" strokeWidth="2.5" fill="#eef2ff" />
        <line x1="59" y1="55" x2="66" y2="62" stroke="#818cf8" strokeWidth="2.5" strokeLinecap="round" />
        <text x="50" y="51" textAnchor="middle" fill="#818cf8" style={{ fontSize: 14, fontWeight: 700 }}>?</text>
        <circle cx="12" cy="40" r="3" fill="#fde68a" opacity="0.7" />
        <circle cx="88" cy="30" r="2.5" fill="#a7f3d0" opacity="0.7" />
        <circle cx="82" cy="58" r="2" fill="#fbcfe8" opacity="0.7" />
        <circle cx="20" cy="18" r="1.5" fill="#bae6fd" opacity="0.7" />
      </svg>
      <p className="text-[#3d4f6a] mb-1 text-center" style={{ fontSize: 13, fontWeight: 600 }}>
        No results found{sourceName ? ` in ${sourceName}` : " for this source"}
      </p>
      <p className="text-[#9ca8b8] text-center max-w-xs" style={{ fontSize: 12, lineHeight: 1.5 }}>
        Try adjusting your search terms or filters to broaden your results.
      </p>
    </div>
  );
}

/* ─── Global Empty State ─── */
export function GlobalEmptyState({ query }: { query: string }) {
  return (
    <div className="bg-[#f4f6f9] min-h-[50vh] flex items-center justify-center px-4 sm:px-6 py-10 sm:py-16">
      <div className="text-center max-w-lg">
        {/* Colorful illustration */}
        <div className="relative mx-auto mb-8" style={{ width: 260, height: 200 }}>
          <svg width="260" height="200" viewBox="0 0 260 200" fill="none" className="mx-auto">
            {/* Ground shadow */}
            <ellipse cx="130" cy="178" rx="85" ry="14" fill="#e0e7ff" opacity="0.5" />

            {/* Back folder */}
            <rect x="60" y="50" width="140" height="110" rx="14" fill="#e0e7ff" />
            <path d="M60 64c0-7.7 6.3-14 14-14h32l12 14h62c7.7 0 14 6.3 14 14v82c0 7.7-6.3 14-14 14H74c-7.7 0-14-6.3-14-14V64z" fill="#c7d2fe" />

            {/* Front card */}
            <rect x="78" y="70" width="104" height="80" rx="10" fill="white" stroke="#d4d9e3" strokeWidth="1.5">
              <animate attributeName="y" values="70;67;70" dur="3s" repeatCount="indefinite" />
            </rect>
            <rect x="90" y="82" width="44" height="3.5" rx="1.75" fill="#cbd5e1" />
            <rect x="90" y="91" width="62" height="2.5" rx="1.25" fill="#e2e8f0" />
            <rect x="90" y="98" width="52" height="2.5" rx="1.25" fill="#e2e8f0" />
            <rect x="90" y="105" width="34" height="2.5" rx="1.25" fill="#e2e8f0" />
            {/* Tiny color accent bar on card */}
            <rect x="90" y="116" width="20" height="4" rx="2" fill="#a78bfa" opacity="0.5" />
            <rect x="114" y="116" width="14" height="4" rx="2" fill="#34d399" opacity="0.4" />
            <rect x="132" y="116" width="16" height="4" rx="2" fill="#fbbf24" opacity="0.4" />

            {/* Magnifying glass */}
            <g>
              <circle cx="165" cy="125" r="24" fill="#fef3c7" stroke="#fbbf24" strokeWidth="3" />
              <circle cx="165" cy="125" r="17" fill="white" stroke="#fbbf24" strokeWidth="2" />
              <line x1="183" y1="143" x2="196" y2="156" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
              {/* X mark */}
              <line x1="159" y1="119" x2="171" y2="131" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="171" y1="119" x2="159" y2="131" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Floating stars */}
            <g opacity="0.7">
              <path d="M28 55l3 6.5 7 1-5 5 1.2 7-6.2-3.3L21.8 74.5 23 67.5l-5-5 7-1z" fill="#fbbf24" />
            </g>
            <g opacity="0.5">
              <path d="M225 48l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#a78bfa" />
            </g>
            <g opacity="0.5">
              <path d="M42 148l2 4 4.5.7-3.2 3 .8 4.5-4-2.2-4 2.2.8-4.5-3.2-3 4.5-.7z" fill="#34d399" />
            </g>

            {/* Floating circles — colorful scattered */}
            <circle cx="18" cy="85" r="6" fill="#fecdd3" opacity="0.7">
              <animate attributeName="cy" values="85;80;85" dur="4s" repeatCount="indefinite" />
            </circle>
            <circle cx="242" cy="80" r="5" fill="#bae6fd" opacity="0.7">
              <animate attributeName="cy" values="80;75;80" dur="3.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="30" cy="125" r="4" fill="#a7f3d0" opacity="0.6" />
            <circle cx="235" cy="135" r="4.5" fill="#fde68a" opacity="0.6" />
            <circle cx="55" cy="38" r="3" fill="#c4b5fd" opacity="0.5" />
            <circle cx="205" cy="35" r="3.5" fill="#fbcfe8" opacity="0.6">
              <animate attributeName="cy" values="35;31;35" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="15" cy="140" r="2" fill="#93c5fd" opacity="0.4" />
            <circle cx="248" cy="110" r="2.5" fill="#fca5a5" opacity="0.4" />

            {/* Mini floating doc snippets */}
            <g opacity="0.5">
              <rect x="10" y="100" width="30" height="22" rx="5" fill="white" stroke="#d4d9e3" strokeWidth="1">
                <animate attributeName="y" values="100;96;100" dur="3.8s" repeatCount="indefinite" />
              </rect>
              <rect x="15" y="106" width="16" height="2" rx="1" fill="#93c5fd" />
              <rect x="15" y="111" width="20" height="1.5" rx="0.75" fill="#e2e8f0" />
              <rect x="15" y="115" width="12" height="1.5" rx="0.75" fill="#e2e8f0" />
            </g>
            <g opacity="0.5">
              <rect x="218" y="95" width="30" height="22" rx="5" fill="white" stroke="#d4d9e3" strokeWidth="1">
                <animate attributeName="y" values="95;91;95" dur="4.2s" repeatCount="indefinite" />
              </rect>
              <rect x="223" y="101" width="16" height="2" rx="1" fill="#86efac" />
              <rect x="223" y="106" width="20" height="1.5" rx="0.75" fill="#e2e8f0" />
              <rect x="223" y="110" width="12" height="1.5" rx="0.75" fill="#e2e8f0" />
            </g>

            {/* Tiny sparkle dots */}
            <circle cx="110" cy="35" r="2" fill="#fbbf24" opacity="0.6" />
            <circle cx="175" cy="38" r="1.5" fill="#a78bfa" opacity="0.5" />
            <circle cx="80" cy="170" r="2" fill="#f472b6" opacity="0.4" />
            <circle cx="185" cy="168" r="1.5" fill="#38bdf8" opacity="0.4" />
          </svg>
        </div>

        <h2 className="text-[#1a2b4a] mb-2" style={{ fontSize: 22, fontWeight: 600 }}>No results found for your search</h2>
        <p className="text-[#6b7a90] mb-8 max-w-md mx-auto" style={{ fontSize: 14, lineHeight: 1.6 }}>
          We searched across all sources but couldn&apos;t find anything matching{" "}
          <span className="text-[#0078b8]" style={{ fontWeight: 600 }}>&quot;{query}&quot;</span>
        </p>
        <div className="bg-white rounded-xl border border-[#edf0f4] p-5 sm:p-6 text-left max-w-sm mx-auto shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-[#fffbeb] flex items-center justify-center"><Lightbulb className="w-4 h-4 text-[#d97706]" /></div>
            <span className="text-[#1a2b4a]" style={{ fontSize: 13.5, fontWeight: 600 }}>Suggestions</span>
          </div>
          <ul className="space-y-3">
            {[
              { icon: Search, title: "Try different keywords", desc: "Use alternative terms or synonyms for your search" },
              { icon: FileText, title: "Check your spelling", desc: "Make sure all words are spelled correctly" },
              { icon: Globe, title: "Use broader search terms", desc: "Remove specific filters or use more general terms" },
            ].map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-md bg-[#f4f6f9] flex items-center justify-center shrink-0 mt-0.5"><item.icon className="w-3.5 h-3.5 text-[#8c97a8]" /></div>
                <div>
                  <p className="text-[#1a2b4a]" style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{item.title}</p>
                  <p className="text-[#8c97a8]" style={{ fontSize: 12, lineHeight: 1.4 }}>{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button className="px-5 py-2 rounded-lg bg-[#00aeef] hover:bg-[#009cd8] text-white transition-colors" style={{ fontSize: 13, fontWeight: 500 }}>Clear search</button>
          <button className="px-5 py-2 rounded-lg border border-[#e1e5ea] text-[#5a6b82] hover:bg-[#f4f6f9] transition-colors" style={{ fontSize: 13, fontWeight: 500 }}>Browse all sources</button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   PROGRESSIVE SEARCH BANNER
   ───────────────────────────────────────────────────── */
function ProgressiveSearchBanner({
  loadedCount,
  totalSections,
  allLoaded,
  sourceNames,
  states,
}: {
  loadedCount: number;
  totalSections: number;
  allLoaded: boolean;
  sourceNames: { key: string; label: string }[];
  states: Record<string, SectionStatus>;
}) {
  if (allLoaded) {
    return (
      <div
        className="mb-4 rounded-xl border border-[#a7f3d0] bg-gradient-to-r from-[#ecfdf5] to-[#f0fdf4] px-4 sm:px-5 py-3 sm:py-3.5 flex items-center gap-3"
        style={{ animation: "fadeIn 0.4s ease" }}
      >
        <div className="w-8 h-8 rounded-full bg-[#d1fae5] flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-4.5 h-4.5 text-[#059669]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[#047857]" style={{ fontSize: 13, fontWeight: 600 }}>
            All {totalSections} sources loaded
          </p>
          <p className="text-[#6b7a90] hidden sm:block" style={{ fontSize: 12 }}>
            Results from all enterprise systems are now available.
          </p>
        </div>
      </div>
    );
  }

  // Still loading
  const loadedNames = sourceNames.filter(s => states[s.key] === "loaded").map(s => s.label);
  const pendingNames = sourceNames.filter(s => states[s.key] === "loading" || states[s.key] === "slow").map(s => s.label);

  return (
    <div className="mb-4 rounded-xl border border-[#93c5fd]/60 bg-gradient-to-r from-[#eff6ff] via-[#f0f6fd] to-[#eef2ff] px-4 sm:px-5 py-3.5 sm:py-4">
      {/* Top row — searching message + progress */}
      <div className="flex items-center gap-3 mb-3">
        <div className="relative shrink-0">
          <div className="w-8 h-8 rounded-full bg-[#dbeafe] flex items-center justify-center">
            <Search className="w-4 h-4 text-[#2563eb]" />
          </div>
          <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-white flex items-center justify-center">
            <Loader2 className="w-2.5 h-2.5 text-[#3b82f6]" style={{ animation: "spin 1.2s linear infinite" }} />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[#1a2b4a]" style={{ fontSize: 13.5, fontWeight: 600 }}>
            Searching across {totalSections} enterprise systems…
          </p>
          <p className="text-[#6b7a90] hidden sm:block" style={{ fontSize: 12, lineHeight: 1.4 }}>
            Results appear progressively as each system responds. You can start browsing loaded results below.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-white border border-[#bfdbfe] text-[#2563eb] shrink-0 shadow-sm" style={{ fontSize: 12, fontWeight: 600 }}>
          {loadedCount}/{totalSections}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 rounded-full bg-[#dbeafe] overflow-hidden mb-3">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${(loadedCount / totalSections) * 100}%`,
            background: "linear-gradient(90deg, #3b82f6, #00aeef)",
          }}
        />
      </div>

      {/* Source pills */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {sourceNames.map((s) => {
          const st = states[s.key];
          if (st === "loaded") {
            return (
              <span key={s.key} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#d1fae5] text-[#047857] border border-[#a7f3d0]" style={{ fontSize: 10.5, fontWeight: 500 }}>
                <CheckCircle2 className="w-3 h-3" />{s.label}
              </span>
            );
          }
          if (st === "error") {
            return (
              <span key={s.key} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#fef2f2] text-[#dc2626] border border-[#fecaca]" style={{ fontSize: 10.5, fontWeight: 500 }}>
                <AlertTriangle className="w-3 h-3" />{s.label}
              </span>
            );
          }
          if (st === "empty") {
            return (
              <span key={s.key} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#f4f6f9] text-[#6b7a90] border border-[#e1e5ea]" style={{ fontSize: 10.5, fontWeight: 500 }}>
                <SearchX className="w-3 h-3" />{s.label}
              </span>
            );
          }
          if (st === "slow") {
            return (
              <span key={s.key} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#fffbeb] text-[#b45309] border border-[#fde68a]" style={{ fontSize: 10.5, fontWeight: 500 }}>
                <Loader2 className="w-3 h-3" style={{ animation: "spin 1.5s linear infinite" }} />{s.label}
              </span>
            );
          }
          // loading
          return (
            <span key={s.key} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white text-[#6b7a90] border border-[#e1e5ea]" style={{ fontSize: 10.5, fontWeight: 500 }}>
              <Loader2 className="w-3 h-3 text-[#93c5fd]" style={{ animation: "spin 1.2s linear infinite" }} />{s.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   ACCORDION SECTION — Smart auto-collapse & compact states
   ───────────────────────────────────────────────────── */
function AccordionSection({
  icon: Icon,
  title,
  count,
  accent,
  defaultOpen = true,
  status = "loaded",
  onRetry,
  children,
}: {
  icon: LucideIcon;
  title: string;
  count: number;
  accent: AccentTheme;
  defaultOpen?: boolean;
  status?: SectionStatus;
  onRetry?: () => void;
  children: ReactNode;
}) {
  const [userToggled, setUserToggled] = useState<boolean | null>(null);
  const prevStatus = useRef(status);

  const getAutoOpen = useCallback(() => {
    if (status === "loading") return false;
    if (status === "slow") return false;
    if (status === "empty") return false;
    if (status === "error") return true;
    return defaultOpen;
  }, [status, defaultOpen]);

  useEffect(() => {
    if (prevStatus.current !== status) {
      setUserToggled(null);
      prevStatus.current = status;
    }
  }, [status]);

  const isOpen = userToggled !== null ? userToggled : getAutoOpen();

  const handleToggle = () => {
    setUserToggled(!isOpen);
  };

  const showCount = status === "loaded" || status === "empty";
  const displayCount = status === "empty" ? 0 : count;

  const renderCompactStatusMessage = () => {
    if (status === "loading") {
      return (
        <span className="flex items-center gap-1.5 text-[#6b7a90] shrink-0" style={{ fontSize: 12 }}>
          <Loader2 className="w-3.5 h-3.5 text-[#3b82f6]" style={{ animation: "spin 1.2s linear infinite" }} />
          <span className="hidden sm:inline">Fetching results…</span>
          <span className="sm:hidden">Loading…</span>
        </span>
      );
    }
    if (status === "slow") {
      return (
        <span className="flex items-center gap-1.5 text-[#b45309] shrink-0" style={{ fontSize: 12 }}>
          <Loader2 className="w-3.5 h-3.5" style={{ animation: "spin 1.5s linear infinite" }} />
          <span className="hidden sm:inline">Fetching results from this system… This may take a few seconds.</span>
          <span className="sm:hidden">Slow response…</span>
        </span>
      );
    }
    if (status === "empty") {
      return (
        <span className="flex items-center gap-1.5 text-[#8c97a8] shrink-0" style={{ fontSize: 12 }}>
          <SearchX className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">No results found from this source.</span>
          <span className="sm:hidden">No results</span>
        </span>
      );
    }
    if (status === "error") {
      return (
        <span className="flex items-center gap-1.5 text-[#dc2626] shrink-0" style={{ fontSize: 12 }}>
          <AlertTriangle className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Error loading results</span>
          <span className="sm:hidden">Error</span>
        </span>
      );
    }
    return null;
  };

  return (
    <div
      className={`rounded-xl border ${accent.border} overflow-hidden ${
        isOpen && status === "loaded" ? "shadow-[0_1px_6px_rgba(0,0,0,0.04)]" : ""
      }`}
      style={{ transition: "box-shadow 0.25s ease, border-color 0.25s ease" }}
    >
      {/* Accent line */}
      <div
        className={accent.accentLine}
        style={{
          height: isOpen && status === "loaded" ? 3 : 2,
          opacity: status === "loading" || status === "slow" ? 0.4 : 1,
          transition: "height 0.25s ease, opacity 0.25s ease",
        }}
      />

      <button
        onClick={handleToggle}
        className={`w-full flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-2.5 sm:py-3 ${accent.headerBg} transition-colors hover:brightness-[0.98] group`}
      >
        <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg ${accent.iconBg} flex items-center justify-center shrink-0`}>
          {status === "loading" ? (
            <Loader2 className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${accent.iconColor}`} style={{ animation: "spin 1.2s linear infinite" }} />
          ) : (
            <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${accent.iconColor}`} />
          )}
        </div>

        <span className={`flex-1 text-left truncate ${status === "loading" || status === "slow" ? "text-[#6b7a90]" : "text-[#1a2b4a]"}`} style={{ fontSize: 13.5, fontWeight: 600 }}>
          {title}
        </span>

        {renderCompactStatusMessage()}

        {showCount && (
          <span className={`px-2 py-0.5 rounded-full ${accent.countBg} ${accent.countText}`} style={{ fontSize: 11, fontWeight: 600 }}>{displayCount}</span>
        )}

        {status === "loaded" && count > 0 && (
          <a href="#" onClick={(e) => e.stopPropagation()} className={`${accent.viewMoreColor} ${accent.viewMoreHover} transition-colors ml-1 hidden sm:inline`} style={{ fontSize: 12, fontWeight: 500 }}>View more</a>
        )}

        <ChevronDown className={`w-4 h-4 text-[#8c97a8] shrink-0 ml-1 transition-transform duration-250 ${isOpen ? "rotate-0" : "-rotate-90"}`} />
      </button>

      {/* Collapsible body */}
      <div
        className="overflow-hidden"
        style={{
          maxHeight: isOpen ? 2000 : 0,
          opacity: isOpen ? 1 : 0,
          transition: "max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease",
        }}
      >
        <div className="bg-white p-2.5 sm:p-4">
          {status === "loading" && (
            <div className="flex items-center justify-center py-6 gap-3">
              <Loader2 className="w-5 h-5 text-[#3b82f6]" style={{ animation: "spin 1.2s linear infinite" }} />
              <span className="text-[#6b7a90]" style={{ fontSize: 13 }}>Fetching results…</span>
            </div>
          )}
          {status === "slow" && (
            <div className="flex flex-col items-center justify-center py-6 px-4">
              <div className="relative mb-3">
                <div className="w-10 h-10 rounded-full bg-[#fffbeb] flex items-center justify-center">
                  <Loader2 className="w-5 h-5 text-[#d97706]" style={{ animation: "spin 1.2s linear infinite" }} />
                </div>
                <div className="absolute inset-0 rounded-full border-2 border-[#fde68a]/40" style={{ animation: "pulse 2s ease-in-out infinite" }} />
              </div>
              <p className="text-[#1a2b4a] mb-1 text-center" style={{ fontSize: 13.5, fontWeight: 600 }}>Still fetching results…</p>
              <p className="text-[#8c97a8] text-center max-w-xs" style={{ fontSize: 12, lineHeight: 1.5 }}>This is taking longer than usual. The source may be experiencing high load.</p>
            </div>
          )}
          {status === "error" && <ErrorState onRetry={onRetry} sourceName={title} />}
          {status === "empty" && <SectionEmptyState sourceName={title} />}
          {status === "loaded" && (
            <div style={{ animation: "fadeIn 0.4s ease" }}>{children}</div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Shared Result Row ─── */
function ResultRow({ icon, title, snippet, meta, source }: {
  icon: ReactNode; title: string; snippet: string; meta: string[]; type?: string; source?: string;
}) {
  return (
    <div className="group flex items-start gap-2.5 sm:gap-3.5 py-3 sm:py-3.5 px-2 sm:px-3 rounded-lg hover:bg-[#f8f9fc] transition-colors cursor-pointer -mx-1">
      <div className="mt-0.5 shrink-0 hidden sm:block">{icon}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 flex-wrap">
          <a href="#" className="text-[#1a2b4a] hover:text-[#0078b8] transition-colors truncate" style={{ fontSize: 13.5, fontWeight: 600, lineHeight: 1.4 }}>{title}</a>
          {source && <SourceChip source={source} />}
        </div>
        <p className="text-[#6b7a90] mb-1.5 line-clamp-2" style={{ fontSize: 12.5, lineHeight: 1.55 }}>{snippet}</p>
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          {meta.map((m, i) => (<span key={i} className="text-[#9ca8b8] flex items-center gap-1" style={{ fontSize: 11 }}>{m}</span>))}
        </div>
      </div>
      <div className="flex items-center gap-0.5 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0 mt-1">
        <button className="p-1 rounded text-[#c0c8d4] hover:text-[#5a6b82] hover:bg-[#edf0f4] transition-colors hidden sm:block"><Star className="w-3.5 h-3.5" /></button>
        <button className="p-1 rounded text-[#c0c8d4] hover:text-[#5a6b82] hover:bg-[#edf0f4] transition-colors"><ExternalLink className="w-3.5 h-3.5" /></button>
        <button className="p-1 rounded text-[#c0c8d4] hover:text-[#5a6b82] hover:bg-[#edf0f4] transition-colors"><MoreHorizontal className="w-3.5 h-3.5" /></button>
      </div>
    </div>
  );
}

/* ─── News Card with Image ─── */
function NewsCard({ title, snippet, meta, source, imageUrl }: {
  title: string; snippet: string; meta: string[]; source: string; imageUrl: string;
}) {
  return (
    <div className="group flex items-start gap-3 sm:gap-4 py-3 sm:py-4 px-2 sm:px-3 rounded-lg hover:bg-[#f8f9fc] transition-colors cursor-pointer -mx-1">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 sm:gap-2 mb-1 flex-wrap">
          <a href="#" className="text-[#1a2b4a] hover:text-[#0078b8] transition-colors" style={{ fontSize: 13.5, fontWeight: 600, lineHeight: 1.4 }}>{title}</a>
          <SourceChip source={source} />
        </div>
        <p className="text-[#6b7a90] mb-2 line-clamp-2" style={{ fontSize: 12.5, lineHeight: 1.55 }}>{snippet}</p>
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          {meta.map((m, i) => (<span key={i} className="text-[#9ca8b8] flex items-center gap-1" style={{ fontSize: 11 }}>{m}</span>))}
        </div>
      </div>
      <div className="w-20 h-16 sm:w-24 sm:h-20 rounded-lg overflow-hidden shrink-0 bg-[#edf0f4]">
        <ImageWithFallback src={imageUrl} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
      </div>
    </div>
  );
}

/* ─── File type icon helper ─── */
const typeIcon = (type: string) => {
  switch (type) {
    case "pdf": return <FileType className="w-4.5 h-4.5 text-[#e74856]" />;
    case "docx": return <FileText className="w-4.5 h-4.5 text-[#2b579a]" />;
    case "pptx": return <Presentation className="w-4.5 h-4.5 text-[#d04423]" />;
    case "xlsx": return <FileSpreadsheet className="w-4.5 h-4.5 text-[#217346]" />;
    default: return <FileText className="w-4.5 h-4.5 text-[#6b7a90]" />;
  }
};

/* ─── File type config ─── */
const fileTypeConfig: Record<string, { color: string; bg: string; label: string }> = {
  pdf:  { color: "#e74856", bg: "#fef2f2", label: "PDF" },
  docx: { color: "#2b579a", bg: "#eff6ff", label: "DOCX" },
  pptx: { color: "#d04423", bg: "#fff7ed", label: "PPTX" },
  xlsx: { color: "#217346", bg: "#ecfdf5", label: "XLSX" },
};

const fileTypeIconLarge = (type: string) => {
  const cfg = fileTypeConfig[type] || { color: "#6b7a90", bg: "#f4f6f9", label: type.toUpperCase() };
  switch (type) {
    case "pdf": return <FileType className="w-6 h-6" style={{ color: cfg.color }} />;
    case "docx": return <FileText className="w-6 h-6" style={{ color: cfg.color }} />;
    case "pptx": return <Presentation className="w-6 h-6" style={{ color: cfg.color }} />;
    case "xlsx": return <FileSpreadsheet className="w-6 h-6" style={{ color: cfg.color }} />;
    default: return <FileText className="w-6 h-6" style={{ color: cfg.color }} />;
  }
};

/* ─── File Card (redesigned) ─── */
function FileCard({ file }: { file: typeof fileResults[number] }) {
  const cfg = fileTypeConfig[file.type] || { color: "#6b7a90", bg: "#f4f6f9", label: file.type.toUpperCase() };
  return (
    <div className="group bg-[#fafbfc] hover:bg-white border border-[#edf0f4] hover:border-[#d4e4f7] rounded-xl p-3.5 sm:p-4 transition-all duration-200 cursor-pointer hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
      <div className="flex items-start gap-3 sm:gap-3.5">
        {/* File icon */}
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 border border-[#edf0f4]" style={{ backgroundColor: cfg.bg }}>
          {fileTypeIconLarge(file.type)}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Title row */}
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <a href="#" className="text-[#1a2b4a] hover:text-[#0078b8] transition-colors" style={{ fontSize: 13.5, fontWeight: 600, lineHeight: 1.3 }}>
              {file.title}
            </a>
            {file.badge && <SourceChip source={file.badge} />}
          </div>

          {/* Breadcrumb path */}
          <p className="text-[#8c97a8] mb-1" style={{ fontSize: 11.5, lineHeight: 1.3 }}>{file.path}</p>

          {/* Modified date */}
          <p className="text-[#9ca8b8] mb-2" style={{ fontSize: 11 }}>{file.modified}</p>

          {/* Preview text */}
          <p className="text-[#6b7a90] line-clamp-2" style={{ fontSize: 12, lineHeight: 1.5 }}>{file.preview}</p>

          {/* Footer meta */}
          <div className="flex items-center gap-3 mt-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[#6b7a90] bg-[#f0f2f5]" style={{ fontSize: 10, fontWeight: 600 }}>
              {cfg.label}
            </span>
            <span className="text-[#9ca8b8]" style={{ fontSize: 10.5 }}>{file.size}</span>
            <span className="text-[#d0d5dd]">·</span>
            <span className="text-[#9ca8b8]" style={{ fontSize: 10.5 }}>{file.author}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5">
          <button className="p-1.5 rounded-lg text-[#c0c8d4] hover:text-[#d97706] hover:bg-[#fef3c7] transition-colors"><Download className="w-3.5 h-3.5" /></button>
          <button className="p-1.5 rounded-lg text-[#c0c8d4] hover:text-[#d97706] hover:bg-[#fef3c7] transition-colors"><ExternalLink className="w-3.5 h-3.5" /></button>
        </div>
      </div>
    </div>
  );
}

/* ─── Mock Data ─── */
const itHrResults = [
  { title: "IT Service Desk — Password Reset Portal", snippet: "Self-service password reset tool for Active Directory and internal applications. Supports MFA enrollment and account recovery options for all Barclays colleagues.", meta: ["Updated 1 day ago", "12,430 views"], type: "portal", source: "IT Services" },
  { title: "Colleague Direct — Benefits & Pay Overview", snippet: "Access your payslips, benefits elections, pension contributions, and total compensation statement. Updated with 2026 tax year adjustments.", meta: ["Updated 3 days ago", "8,921 views"], type: "app", source: "HR Services" },
  { title: "IT Equipment Request & Provisioning Guide", snippet: "Standard procedure for ordering laptops, monitors, peripherals, and software licences. Includes approval workflow and typical fulfilment timelines.", meta: ["Updated 1 week ago", "3,204 views"], type: "docx", source: "IT Support" },
  { title: "HR Policy Hub — Leave & Absence Management", snippet: "Comprehensive leave policies including annual leave, sick leave, parental leave, and sabbatical requests. Includes line manager approval workflows.", meta: ["Updated 2 weeks ago", "6,712 views"], type: "portal", source: "Human Resources" },
];

const sitesResults = [
  { title: "Barclays Global Technology Hub", snippet: "Central site for all technology teams across regions. Access architecture standards, engineering blogs, tech talks schedule, and innovation lab updates.", meta: ["2,341 members", "Active community"], type: "site", source: "London & Glasgow" },
  { title: "Annual Town Hall — Q1 2026 Strategy Update", snippet: "Join the leadership team for a live Q&A on strategic priorities, financial performance, and organizational changes. March 15, 2026 at 10:00 GMT.", meta: ["15 Mar 2026", "All colleagues"], type: "event", source: "Virtual" },
  { title: "Canary Wharf Campus — Floor Plans & Amenities", snippet: "Interactive floor plans, meeting room directory, cafeteria menus, and building access information for the London headquarters campus.", meta: ["One Churchill Place", "Updated recently"], type: "site", source: "London, UK" },
];

const newsResults = [
  { title: "Barclays Launches AI-Powered Customer Service Platform", snippet: "New generative AI capabilities rolled out across retail banking to improve response times and personalise customer interactions at scale.", meta: ["Published 2 Mar 2026", "4,892 reads"], source: "Technology", imageUrl: "https://images.unsplash.com/photo-1767950467836-ef59566126c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwY3VzdG9tZXIlMjBzZXJ2aWNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzMwMTU2MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { title: "Sustainability Report 2025 — Key Highlights", snippet: "Barclays surpassed its green financing targets by 15%, with £12.3bn in sustainable funding facilitated across investment and corporate banking.", meta: ["Published 28 Feb 2026", "3,102 reads"], source: "Corporate News", imageUrl: "https://images.unsplash.com/photo-1764885518069-84608997f900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGVuZXJneSUyMHN1c3RhaW5hYmxlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzczMDE1NjI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { title: "Employee Wellness Month ��� March 2026 Activities", snippet: "Full schedule of wellness activities including mindfulness workshops, fitness challenges, and mental health awareness sessions across all offices.", meta: ["Published 1 Mar 2026", "2,456 reads"], source: "People & Culture", imageUrl: "https://images.unsplash.com/photo-1758599879795-536d5f203de9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbXBsb3llZSUyMHdlbGxuZXNzJTIwbWVkaXRhdGlvbiUyMGNvcnBvcmF0ZXxlbnwxfHx8fDE3NzMwMTU2MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
];

const serviceNowResults = [
  { title: "INC0041285 — VPN Connection Issues on macOS", snippet: "Known issue affecting GlobalProtect VPN connections on macOS Sequoia 15.3. Workaround available while permanent fix is deployed by end of week.", meta: ["Priority: P3", "Status: In Progress"], type: "incident", source: "ServiceNow" },
  { title: "REQ0078234 — Software Licence: Figma Enterprise", snippet: "Request for additional Figma Enterprise seats for the UX Design team in London. Pending approval from cost centre manager.", meta: ["Submitted 5 Mar 2026", "Status: Pending"], type: "request", source: "ServiceNow" },
  { title: "KB0012456 — How to Configure Outlook on Mobile", snippet: "Step-by-step guide for setting up Barclays email on iOS and Android devices using Microsoft Intune managed profiles.", meta: ["Updated 1 week ago", "9,234 views"], type: "kb", source: "ServiceNow" },
];

const peopleResults = [
  { name: "Sarah Mitchell", title: "VP, Financial Planning & Analysis", department: "Finance", location: "London, UK", avatar: "SM", gradientFrom: "#3b82f6", gradientTo: "#2563eb" },
  { name: "Priya Sharma", title: "Director, Digital Architecture", department: "Technology", location: "London, UK", avatar: "PS", gradientFrom: "#10b981", gradientTo: "#059669" },
  { name: "David Chen", title: "Head of Market Risk Analytics", department: "Risk & Compliance", location: "New York, US", avatar: "DC", gradientFrom: "#8b5cf6", gradientTo: "#6d28d9" },
  { name: "Emma Richardson", title: "Senior Operations Manager", department: "Operations", location: "Manchester, UK", avatar: "ER", gradientFrom: "#f59e0b", gradientTo: "#d97706" },
];

const fileResults = [
  { title: "Q4 2025 Financial Performance Review", path: "Finance > Quarterly Reports", modified: "Modified 2 days ago", preview: "Comprehensive quarterly review covering revenue performance, operating costs, and strategic initiative progress across all business divisions.", type: "pdf", size: "2.4 MB", author: "Sarah Mitchell", badge: null },
  { title: "Colleague Direct — Benefits Guide 2026", path: "Organisation > Colleague Direct", modified: "Modified 5 days ago", preview: "Complete guide to colleague benefits including healthcare, pension contributions, share schemes, and wellbeing support programmes.", type: "pdf", size: "3.1 MB", author: "HR Team", badge: "Colleague Direct" },
  { title: "Digital Transformation Strategy Roadmap", path: "Technology > Strategy", modified: "Modified 3 days ago", preview: "Strategic roadmap outlining key technology initiatives, cloud migration timelines, and digital innovation priorities for FY2026.", type: "pptx", size: "8.1 MB", author: "Priya Sharma", badge: null },
  { title: "Travel & Expenses Policy FY2026", path: "Organisation > HR Policies", modified: "Modified 2 weeks ago", preview: "Updated travel and expenses guidelines including per diem rates, approval workflows, and reimbursement procedures.", type: "xlsx", size: "1.2 MB", author: "Emma Richardson", badge: null },
  { title: "Employee Onboarding Guide 2026", path: "Organisation > 1CP Hub", modified: "Modified 1 week ago", preview: "Step-by-step onboarding guide for new joiners covering IT setup, building access, team introductions, and training schedule.", type: "docx", size: "3.3 MB", author: "James Crawford", badge: null },
];

const resourceTiles = [
  { title: "Barclays Live", icon: BarChart3, bg: "#1a4d6b" },
  { title: "Barclays Digital Wings", icon: GraduationCap, bg: "#f4c6ce" },
  { title: "Barclays Uniform", icon: Shirt, bg: "#d81b60" },
  { title: "Barclays Brand Site", icon: Palette, bg: "#0d7377" },
  { title: "Recognition at Barclays", icon: ThumbsUp, bg: "#e8e322" },
  { title: "Barclays Data Portal (BDP)", icon: Database, bg: "#3f2ab5" },
];

/* ─── ServiceNow type badge ─── */
function SnowBadge({ type }: { type: string }) {
  const styles: Record<string, string> = { incident: "bg-[#fef2f2] text-[#dc2626] border-[#fecaca]", request: "bg-[#fffbeb] text-[#d97706] border-[#fde68a]", kb: "bg-[#f0fdf4] text-[#16a34a] border-[#bbf7d0]" };
  const labels: Record<string, string> = { incident: "Incident", request: "Request", kb: "Knowledge" };
  return <span className={`px-1.5 py-0.5 rounded border ${styles[type] || ""} shrink-0`} style={{ fontSize: 10, fontWeight: 600 }}>{labels[type] || type}</span>;
}

/* ─── Section registry ─── */
interface SectionStates {
  itHr: SectionStatus;
  sites: SectionStatus;
  news: SectionStatus;
  serviceNow: SectionStatus;
  people: SectionStatus;
  files: SectionStatus;
  resources: SectionStatus;
}

const allSectionNames: { key: keyof SectionStates; label: string }[] = [
  { key: "itHr", label: "IT & HR" },
  { key: "sites", label: "Sites" },
  { key: "news", label: "News" },
  { key: "serviceNow", label: "ServiceNow" },
  { key: "people", label: "People" },
  { key: "files", label: "Files" },
  { key: "resources", label: "Resources" },
];

const leftSectionIds: (keyof SectionStates)[] = ["itHr", "sites", "news", "serviceNow"];
const rightSectionIds: (keyof SectionStates)[] = ["people", "files", "resources"];

const statusLabels: SectionStatus[] = ["loaded", "loading", "slow", "error", "empty"];

/* ─── State Demo Toolbar ─── */
function StateDemoToolbar({
  states, setStates, onSimulate, simulating,
}: {
  states: SectionStates; setStates: (s: SectionStates) => void;
  onSimulate: () => void; simulating: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const presets: { label: string; states: SectionStates }[] = [
    { label: "All Loaded", states: { itHr: "loaded", sites: "loaded", news: "loaded", serviceNow: "loaded", people: "loaded", files: "loaded", resources: "loaded" } },
    { label: "Progressive Loading", states: { itHr: "loading", sites: "loading", news: "loaded", serviceNow: "slow", people: "loaded", files: "loading", resources: "loaded" } },
    { label: "Mixed States", states: { itHr: "loaded", sites: "loading", news: "loaded", serviceNow: "slow", people: "loaded", files: "error", resources: "empty" } },
    { label: "All Loading", states: { itHr: "loading", sites: "loading", news: "loading", serviceNow: "loading", people: "loading", files: "loading", resources: "loading" } },
    { label: "Partial Errors", states: { itHr: "loaded", sites: "error", news: "loaded", serviceNow: "error", people: "loaded", files: "loaded", resources: "error" } },
  ];

  const sectionKeys: { key: keyof SectionStates; label: string }[] = [
    { key: "itHr", label: "IT, HR & Colleague Direct" },
    { key: "sites", label: "Sites & Events" },
    { key: "news", label: "News" },
    { key: "serviceNow", label: "ServiceNow" },
    { key: "people", label: "People" },
    { key: "files", label: "Files" },
    { key: "resources", label: "Resources" },
  ];

  return (
    <div className="mb-5 bg-white rounded-xl border border-[#e1e5ea] overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between px-3 sm:px-5 py-3 hover:bg-[#f8f9fb] transition-colors">
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <div className="w-6 h-6 rounded-md bg-[#f5f3ff] flex items-center justify-center shrink-0"><Settings className="w-3.5 h-3.5 text-[#7c3aed]" /></div>
          <span className="text-[#3d4f6a] shrink-0" style={{ fontSize: 13, fontWeight: 600 }}>State Preview Panel</span>
          <span className="text-[#9ca8b8] hidden sm:inline" style={{ fontSize: 12 }}>— Toggle section states & simulate progressive loading</span>
        </div>
        <ChevronDown className={`w-4 h-4 text-[#8c97a8] transition-transform duration-200 ${isOpen ? "rotate-0" : "-rotate-90"}`} />
      </button>
      {isOpen && (
        <div className="border-t border-[#edf0f4] px-3 sm:px-5 py-4 space-y-4">
          {/* Simulate button */}
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={onSimulate}
              disabled={simulating}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg border transition-all ${
                simulating
                  ? "bg-[#fef3c7] border-[#fcd34d] text-[#b45309] cursor-not-allowed"
                  : "border-[#a7f3d0] bg-[#ecfdf5] text-[#047857] hover:bg-[#d1fae5]"
              }`}
              style={{ fontSize: 12.5, fontWeight: 600 }}
            >
              {simulating ? (
                <><Loader2 className="w-3.5 h-3.5" style={{ animation: "spin 1s linear infinite" }} />Simulation Running…</>
              ) : (
                <><Play className="w-3.5 h-3.5" />Simulate Progressive Loading</>
              )}
            </button>
            <span className="text-[#9ca8b8]" style={{ fontSize: 11.5 }}>
              {simulating ? "Watch sections load one by one" : "See how sections load progressively over ~12 seconds"}
            </span>
          </div>
          {/* Presets */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[#8c97a8] shrink-0" style={{ fontSize: 12, fontWeight: 500 }}>Presets:</span>
            {presets.map((p) => (
              <button key={p.label} onClick={() => setStates(p.states)} className="px-3 py-1.5 rounded-lg border border-[#e1e5ea] text-[#5a6b82] hover:bg-[#f4f6f9] hover:text-[#1a2b4a] transition-colors" style={{ fontSize: 12 }}>{p.label}</button>
            ))}
          </div>
          {/* Per-section controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
            {sectionKeys.map(({ key, label }) => (
              <div key={key} className="flex items-center gap-2">
                <span className="text-[#3d4f6a] w-36 sm:w-48 shrink-0" style={{ fontSize: 12, fontWeight: 500 }}>{label}</span>
                <div className="flex gap-1 flex-wrap">
                  {statusLabels.map((s) => {
                    const isActive = states[key] === s;
                    const colorMap: Record<SectionStatus, string> = {
                      loaded: isActive ? "bg-[#d1fae5] text-[#047857] border-[#a7f3d0]" : "",
                      loading: isActive ? "bg-[#dbeafe] text-[#2563eb] border-[#93c5fd]" : "",
                      slow: isActive ? "bg-[#fef3c7] text-[#b45309] border-[#fcd34d]" : "",
                      error: isActive ? "bg-[#fef2f2] text-[#dc2626] border-[#fecaca]" : "",
                      empty: isActive ? "bg-[#f4f6f9] text-[#475569] border-[#cbd5e1]" : "",
                    };
                    return (
                      <button key={s} onClick={() => setStates({ ...states, [key]: s })} className={`px-2 py-1 rounded-md border transition-colors ${isActive ? colorMap[s] : "border-[#e8ecf2] text-[#9ca8b8] hover:text-[#5a6b82] hover:border-[#d0d5dd]"}`} style={{ fontSize: 10.5, fontWeight: isActive ? 600 : 400 }}>
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   MAIN COMPONENT
   ───────────────────────────────────────────────────── */
export function SearchResults({
  globalEmpty = false,
  query = "Q4 Results",
  previewPanelOpen = false,
  onClosePreviewPanel,
  showGlobalEmpty = false,
  onToggleGlobalEmpty,
}: {
  globalEmpty?: boolean;
  query?: string;
  previewPanelOpen?: boolean;
  onClosePreviewPanel?: () => void;
  showGlobalEmpty?: boolean;
  onToggleGlobalEmpty?: () => void;
}) {
  const [states, setStates] = useState<SectionStates>({
    itHr: "loaded",
    sites: "loaded",
    news: "loaded",
    serviceNow: "loaded",
    people: "loaded",
    files: "loaded",
    resources: "loaded",
  });

  const [simulating, setSimulating] = useState(false);
  const simTimeouts = useRef<ReturnType<typeof setTimeout>[]>([]);

  const handleRetry = (section: keyof SectionStates) => {
    setStates((prev) => ({ ...prev, [section]: "loading" }));
    setTimeout(() => setStates((prev) => ({ ...prev, [section]: "loaded" })), 2000);
  };

  /* ─── Simulate progressive loading — slow and deliberate ─── */
  const handleSimulate = useCallback(() => {
    simTimeouts.current.forEach(clearTimeout);
    simTimeouts.current = [];
    setSimulating(true);

    // Everything starts loading
    setStates({
      itHr: "loading", sites: "loading", news: "loading",
      serviceNow: "loading", people: "loading", files: "loading", resources: "loading",
    });

    // Stagger arrivals slowly so the progressive reordering is very visible
    const schedule: { key: keyof SectionStates; status: SectionStatus; delay: number }[] = [
      // First wave: People arrives fast (right column moves up)
      { key: "people", status: "loaded", delay: 1500 },
      // Second wave: News arrives (left column — news jumps above still-loading itHr, sites)
      { key: "news", status: "loaded", delay: 3000 },
      // Third wave: Resources loads
      { key: "resources", status: "loaded", delay: 4000 },
      // Fourth wave: IT/HR arrives
      { key: "itHr", status: "loaded", delay: 5500 },
      // ServiceNow goes slow
      { key: "serviceNow", status: "slow", delay: 6000 },
      // Files arrives
      { key: "files", status: "loaded", delay: 7500 },
      // Sites arrives
      { key: "sites", status: "loaded", delay: 9000 },
      // ServiceNow finally arrives
      { key: "serviceNow", status: "loaded", delay: 11000 },
    ];

    schedule.forEach(({ key, status, delay }) => {
      const t = setTimeout(() => {
        setStates((prev) => ({ ...prev, [key]: status }));
      }, delay);
      simTimeouts.current.push(t);
    });

    const endT = setTimeout(() => setSimulating(false), 11500);
    simTimeouts.current.push(endT);
  }, []);

  useEffect(() => {
    return () => simTimeouts.current.forEach(clearTimeout);
  }, []);

  /* ─── Progressive sorting ─── */
  const sortByStatus = <T extends string>(ids: T[]): T[] => {
    return [...ids].sort((a, b) => {
      const pa = statusPriority[states[a as keyof SectionStates]];
      const pb = statusPriority[states[b as keyof SectionStates]];
      if (pa !== pb) return pa - pb;
      // Keep original order as tiebreaker
      return ids.indexOf(a) - ids.indexOf(b);
    });
  };

  const sortedLeft = sortByStatus(leftSectionIds);
  const sortedRight = sortByStatus(rightSectionIds);

  const loadedCount = Object.values(states).filter(s => s === "loaded").length;
  const totalSections = Object.keys(states).length;
  const allLoaded = loadedCount === totalSections &&
    !Object.values(states).some(s => s === "loading" || s === "slow");

  /* ─── Section renderers ─── */
  const renderSection = (id: keyof SectionStates) => {
    switch (id) {
      case "itHr":
        return (
          <AccordionSection key="itHr" icon={Headset} title="IT, HR & Colleague Direct" count={itHrResults.length} accent={accents.blue} defaultOpen={true} status={states.itHr} onRetry={() => handleRetry("itHr")}>
            <div className="divide-y divide-[#f0f2f5]">
              {itHrResults.map((r) => (
                <ResultRow key={r.title} icon={r.type === "portal" ? <Globe className="w-4.5 h-4.5 text-[#3b82f6]" /> : r.type === "app" ? <Headset className="w-4.5 h-4.5 text-[#6366f1]" /> : typeIcon(r.type)} title={r.title} snippet={r.snippet} meta={r.meta} source={r.source} />
              ))}
            </div>
          </AccordionSection>
        );

      case "sites":
        return (
          <AccordionSection key="sites" icon={Globe} title="Sites & Events" count={sitesResults.length} accent={accents.teal} defaultOpen={true} status={states.sites} onRetry={() => handleRetry("sites")}>
            <div className="divide-y divide-[#f0f2f5]">
              {sitesResults.map((r) => (
                <ResultRow key={r.title} icon={r.type === "event" ? <Calendar className="w-4.5 h-4.5 text-[#0d9488]" /> : <Globe className="w-4.5 h-4.5 text-[#14b8a6]" />} title={r.title} snippet={r.snippet} meta={r.meta} source={r.source} />
              ))}
            </div>
          </AccordionSection>
        );

      case "news":
        return (
          <AccordionSection key="news" icon={Newspaper} title="News" count={newsResults.length} accent={accents.purple} defaultOpen={true} status={states.news} onRetry={() => handleRetry("news")}>
            <div className="divide-y divide-[#f0f2f5]">
              {newsResults.map((r) => (<NewsCard key={r.title} title={r.title} snippet={r.snippet} meta={r.meta} source={r.source} imageUrl={r.imageUrl} />))}
            </div>
          </AccordionSection>
        );

      case "serviceNow":
        return (
          <AccordionSection key="serviceNow" icon={Wrench} title="ServiceNow" count={serviceNowResults.length} accent={accents.slate} defaultOpen={true} status={states.serviceNow} onRetry={() => handleRetry("serviceNow")}>
            <div className="divide-y divide-[#f0f2f5]">
              {serviceNowResults.map((r) => (
                <div key={r.title} className="group flex items-start gap-2.5 sm:gap-3.5 py-3 sm:py-3.5 px-2 sm:px-3 rounded-lg hover:bg-[#f8f9fc] transition-colors cursor-pointer -mx-1">
                  <div className="mt-0.5 shrink-0 hidden sm:block"><Wrench className="w-4.5 h-4.5 text-[#64748b]" /></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <a href="#" className="text-[#1a2b4a] hover:text-[#0078b8] transition-colors truncate" style={{ fontSize: 13.5, fontWeight: 600, lineHeight: 1.4 }}>{r.title}</a>
                      <SnowBadge type={r.type} />
                      <SourceChip source={r.source} />
                    </div>
                    <p className="text-[#6b7a90] mb-1.5 line-clamp-2" style={{ fontSize: 12.5, lineHeight: 1.55 }}>{r.snippet}</p>
                    <div className="flex items-center gap-3 flex-wrap">
                      {r.meta.map((m, i) => (<span key={i} className="text-[#9ca8b8]" style={{ fontSize: 11 }}>{m}</span>))}
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0 mt-1">
                    <button className="p-1 rounded text-[#c0c8d4] hover:text-[#5a6b82] hover:bg-[#edf0f4] transition-colors"><ExternalLink className="w-3.5 h-3.5" /></button>
                    <button className="p-1 rounded text-[#c0c8d4] hover:text-[#5a6b82] hover:bg-[#edf0f4] transition-colors hidden sm:block"><MoreHorizontal className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              ))}
            </div>
          </AccordionSection>
        );

      case "people":
        return (
          <AccordionSection key="people" icon={Users} title="People" count={peopleResults.length} accent={accents.green} defaultOpen={true} status={states.people} onRetry={() => handleRetry("people")}>
            <div className="space-y-2.5">
              {peopleResults.map((p) => (
                <div key={p.name} className="flex items-start gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-lg hover:bg-[#f8faf8] transition-colors cursor-pointer group">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: `linear-gradient(135deg, ${p.gradientFrom}, ${p.gradientTo})` }}>
                    <span className="text-white" style={{ fontSize: 11, fontWeight: 600 }}>{p.avatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#1a2b4a] truncate group-hover:text-[#047857] transition-colors" style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</p>
                    <p className="text-[#6b7a90] truncate" style={{ fontSize: 11.5, lineHeight: 1.4 }}>{p.title}</p>
                    <div className="flex items-center gap-2 sm:gap-3 mt-1.5 flex-wrap">
                      <span className="flex items-center gap-1 text-[#9ca8b8]" style={{ fontSize: 10.5 }}><Building2 className="w-3 h-3" />{p.department}</span>
                      <span className="flex items-center gap-1 text-[#9ca8b8]" style={{ fontSize: 10.5 }}><MapPin className="w-3 h-3" />{p.location}</span>
                    </div>
                  </div>
                  <div className="flex gap-1 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0 mt-1">
                    <button className="p-1 rounded text-[#c0c8d4] hover:text-[#059669] hover:bg-[#d1fae5] transition-colors"><Mail className="w-3.5 h-3.5" /></button>
                    <button className="p-1 rounded text-[#c0c8d4] hover:text-[#059669] hover:bg-[#d1fae5] transition-colors hidden sm:block"><MessageSquare className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              ))}
            </div>
          </AccordionSection>
        );

      case "files":
        return (
          <AccordionSection key="files" icon={FolderOpen} title="Files" count={fileResults.length} accent={accents.amber} defaultOpen={true} status={states.files} onRetry={() => handleRetry("files")}>
            <div className="space-y-2.5">
              {fileResults.map((f) => (
                <FileCard key={f.title} file={f} />
              ))}
            </div>
          </AccordionSection>
        );

      case "resources":
        return (
          <AccordionSection key="resources" icon={BookOpen} title="Resources" count={resourceTiles.length} accent={accents.indigo} defaultOpen={true} status={states.resources} onRetry={() => handleRetry("resources")}>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
              {resourceTiles.map((r) => {
                const IconComp = r.icon;
                const isLight = r.bg === "#f4c6ce" || r.bg === "#e8e322";
                return (
                  <a key={r.title} href="#" className="group flex flex-col items-center gap-2 sm:gap-2.5 p-2.5 sm:p-3 rounded-xl hover:bg-[#f8f8ff] transition-all duration-200 cursor-pointer text-center">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200 shadow-[0_2px_8px_rgba(0,0,0,0.1)]" style={{ backgroundColor: r.bg }}>
                      <IconComp className="w-6 h-6" style={{ color: isLight ? "#1a2b4a" : "white" }} />
                    </div>
                    <span className="text-[#3d4f6a] group-hover:text-[#4338ca] transition-colors" style={{ fontSize: 11, fontWeight: 500, lineHeight: 1.3 }}>{r.title}</span>
                  </a>
                );
              })}
            </div>
          </AccordionSection>
        );

      default:
        return null;
    }
  };

  return (
    <>
    {/* ─── Sleek Preview Toolbar ─── */}
    {previewPanelOpen && (
      <div className="fixed top-0 left-0 right-0 z-[999] pointer-events-none">
        <div
          className="pointer-events-auto mx-auto mt-2 w-[96vw] max-w-6xl rounded-2xl border border-[#e0e4eb] overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.92)",
            backdropFilter: "blur(16px) saturate(1.4)",
            WebkitBackdropFilter: "blur(16px) saturate(1.4)",
            boxShadow: "0 8px 40px -8px rgba(0,20,60,0.18), 0 2px 8px -2px rgba(0,0,0,0.06)",
            animation: "overlaySlideIn 0.28s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {/* Header row */}
          <div className="flex items-center justify-between px-4 sm:px-5 py-2.5 border-b border-[#edf0f4]/80">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: "linear-gradient(135deg, #ede9fe, #dbeafe)" }}>
                <Settings className="w-3.5 h-3.5 text-[#6d28d9]" />
              </div>
              <span className="text-[#1a2b4a]" style={{ fontSize: 13, fontWeight: 600 }}>State Preview</span>
            </div>
            <div className="flex items-center gap-3">
              {/* Global empty toggle — inline */}
              <div className="flex items-center gap-2">
                <span className="text-[#6b7a90] hidden sm:inline" style={{ fontSize: 11.5 }}>Global Empty</span>
                <button
                  onClick={onToggleGlobalEmpty}
                  className="relative w-9 h-5 rounded-full transition-colors duration-200 shrink-0"
                  style={{ background: showGlobalEmpty ? "#dc2626" : "#d1d5db" }}
                >
                  <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200" style={{ left: showGlobalEmpty ? 18 : 2 }} />
                </button>
              </div>
              <div className="w-px h-4 bg-[#e1e5ea]" />
              {/* Simulate button — compact */}
              <button
                onClick={handleSimulate}
                disabled={simulating}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all"
                style={{
                  background: simulating ? "#fef3c7" : "#ecfdf5",
                  borderColor: simulating ? "#fcd34d" : "#a7f3d0",
                  color: simulating ? "#b45309" : "#047857",
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: simulating ? "not-allowed" : "pointer",
                }}
              >
                {simulating ? (
                  <><Loader2 className="w-3 h-3" style={{ animation: "spin 1s linear infinite" }} />Running…</>
                ) : (
                  <><Play className="w-3 h-3" />Simulate</>
                )}
              </button>
              <div className="w-px h-4 bg-[#e1e5ea]" />
              <button
                onClick={onClosePreviewPanel}
                className="w-6 h-6 rounded-md flex items-center justify-center text-[#8c97a8] hover:text-[#1a2b4a] hover:bg-[#f0f2f5] transition-all"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
          </div>

          {/* Body — compact horizontal layout */}
          <div className="px-4 sm:px-5 py-3 space-y-3">
            {/* Presets row */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[#8c97a8] shrink-0" style={{ fontSize: 11, fontWeight: 500 }}>Presets:</span>
              {[
                { label: "All Loaded", states: { itHr: "loaded" as SectionStatus, sites: "loaded" as SectionStatus, news: "loaded" as SectionStatus, serviceNow: "loaded" as SectionStatus, people: "loaded" as SectionStatus, files: "loaded" as SectionStatus, resources: "loaded" as SectionStatus } },
                { label: "Progressive", states: { itHr: "loading" as SectionStatus, sites: "loading" as SectionStatus, news: "loaded" as SectionStatus, serviceNow: "slow" as SectionStatus, people: "loaded" as SectionStatus, files: "loading" as SectionStatus, resources: "loaded" as SectionStatus } },
                { label: "Mixed", states: { itHr: "loaded" as SectionStatus, sites: "loading" as SectionStatus, news: "loaded" as SectionStatus, serviceNow: "slow" as SectionStatus, people: "loaded" as SectionStatus, files: "error" as SectionStatus, resources: "empty" as SectionStatus } },
                { label: "All Loading", states: { itHr: "loading" as SectionStatus, sites: "loading" as SectionStatus, news: "loading" as SectionStatus, serviceNow: "loading" as SectionStatus, people: "loading" as SectionStatus, files: "loading" as SectionStatus, resources: "loading" as SectionStatus } },
                { label: "Errors", states: { itHr: "loaded" as SectionStatus, sites: "error" as SectionStatus, news: "loaded" as SectionStatus, serviceNow: "error" as SectionStatus, people: "loaded" as SectionStatus, files: "loaded" as SectionStatus, resources: "error" as SectionStatus } },
              ].map((p) => (
                <button
                  key={p.label}
                  onClick={() => setStates(p.states)}
                  className="px-2.5 py-1 rounded-md border border-[#e1e5ea] text-[#5a6b82] hover:bg-[#f4f6f9] hover:text-[#1a2b4a] transition-colors"
                  style={{ fontSize: 11, fontWeight: 500 }}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Per-section controls — wide flowing row */}
            <div className="flex flex-wrap gap-x-5 gap-y-1.5">
              {[
                { key: "itHr" as keyof SectionStates, label: "IT & HR" },
                { key: "sites" as keyof SectionStates, label: "Sites" },
                { key: "news" as keyof SectionStates, label: "News" },
                { key: "serviceNow" as keyof SectionStates, label: "ServiceNow" },
                { key: "people" as keyof SectionStates, label: "People" },
                { key: "files" as keyof SectionStates, label: "Files" },
                { key: "resources" as keyof SectionStates, label: "Resources" },
              ].map(({ key, label }) => (
                <div key={key} className="flex items-center gap-1.5">
                  <span className="text-[#3d4f6a] w-20 shrink-0 truncate" style={{ fontSize: 11, fontWeight: 500 }}>{label}</span>
                  <div className="flex gap-0.5">
                    {statusLabels.map((s) => {
                      const isActive = states[key] === s;
                      const colorMap: Record<SectionStatus, string> = {
                        loaded: isActive ? "bg-[#d1fae5] text-[#047857] border-[#a7f3d0]" : "",
                        loading: isActive ? "bg-[#dbeafe] text-[#2563eb] border-[#93c5fd]" : "",
                        slow: isActive ? "bg-[#fef3c7] text-[#b45309] border-[#fcd34d]" : "",
                        error: isActive ? "bg-[#fef2f2] text-[#dc2626] border-[#fecaca]" : "",
                        empty: isActive ? "bg-[#f4f6f9] text-[#475569] border-[#cbd5e1]" : "",
                      };
                      return (
                        <button key={s} onClick={() => setStates({ ...states, [key]: s })} className={`px-1.5 py-0.5 rounded border transition-colors ${isActive ? colorMap[s] : "border-[#e8ecf2] text-[#b0b9c6] hover:text-[#5a6b82] hover:border-[#d0d5dd]"}`} style={{ fontSize: 10, fontWeight: isActive ? 600 : 400 }}>
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )}

    {globalEmpty ? (
      <GlobalEmptyState query={query} />
    ) : (
    <div className="bg-[#f4f6f9] min-h-[60vh] px-3 sm:px-6 py-4 sm:py-6">
      <div className="max-w-7xl mx-auto">

        {/* ─── Progressive Search Banner ─── */}
        <ProgressiveSearchBanner
          loadedCount={loadedCount}
          totalSections={totalSections}
          allLoaded={allLoaded}
          sourceNames={allSectionNames}
          states={states}
        />

        {/* Results header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0 mb-4 sm:mb-5">
          <p className="text-[#6b7a90]" style={{ fontSize: 13 }}>
            Showing <span className="text-[#1a2b4a]" style={{ fontWeight: 600 }}>1–24</span> of <span className="text-[#1a2b4a]" style={{ fontWeight: 600 }}>1,247</span> results for <span className="text-[#0078b8]" style={{ fontWeight: 600 }}>&quot;{query}&quot;</span>
          </p>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-[#e1e5ea] bg-white text-[#5a6b82] hover:bg-[#f4f6f9] transition-colors" style={{ fontSize: 12 }}>
              <ArrowUpDown className="w-3.5 h-3.5" /><span className="hidden sm:inline">Relevance</span><span className="sm:hidden">Sort</span><ChevronDown className="w-3 h-3" />
            </button>
            <button className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-[#e1e5ea] bg-white text-[#5a6b82] hover:bg-[#f4f6f9] transition-colors" style={{ fontSize: 12 }}>
              <Filter className="w-3.5 h-3.5" />Filters
            </button>
          </div>
        </div>

        {/* Two-column layout — sections animate position changes */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-5 items-start">
          {/* ─── Left Column ─── */}
          <div className="w-full lg:w-[70%] flex flex-col gap-4">
            {sortedLeft.map((id) => (
              <div
                key={id}
                style={{
                  transition: "transform 0.45s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.35s ease",
                }}
              >
                {renderSection(id)}
              </div>
            ))}
          </div>

          {/* ─── Right Column ─── */}
          <div className="w-full lg:w-[30%] flex flex-col gap-4">
            {sortedRight.map((id) => (
              <div
                key={id}
                style={{
                  transition: "transform 0.45s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.35s ease",
                }}
              >
                {renderSection(id)}
              </div>
            ))}

            {/* Help CTA */}
            <div className="bg-gradient-to-br from-[#eef2ff] to-[#e0e7ff] rounded-xl border border-[#c7d2fe]/50 p-4 sm:p-5">
              <h3 className="text-[#1a2b4a] mb-2" style={{ fontSize: 14, fontWeight: 600 }}>Need Help?</h3>
              <p className="text-[#6b7a90] mb-4" style={{ fontSize: 12.5, lineHeight: 1.6 }}>
                Can&apos;t find what you&apos;re looking for? Our support team can help locate resources across the organisation.
              </p>
              <button className="w-full bg-[#4f46e5] hover:bg-[#4338ca] text-white py-2 rounded-lg transition-colors" style={{ fontSize: 13, fontWeight: 500 }}>Contact Support</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    )}
    </>
  );
}
