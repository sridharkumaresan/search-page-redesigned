import { useState } from "react";
import { Search, ChevronRight, Sparkles, Settings } from "lucide-react";
import { AmbientWaveBackground } from "./ui/ambient-wave-background";

export function HeroSearch({
  query,
  setQuery,
  onSearch,
  hasSearched = false,
  onTogglePreviewPanel,
}: {
  query: string;
  setQuery: (q: string) => void;
  onSearch: (overrideQuery?: string) => void;
  hasSearched?: boolean;
  onTogglePreviewPanel?: () => void;
}) {
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const isCompact = hasSearched;

  const isActive = focused || hovered;

  const suggestedChips = [
    "IT Policies",
    "Leave Policy",
    "Laptop Request",
    "Benefits",
  ];

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #002d52 0%, #003d6b 25%, #005a8c 55%, #006da6 80%, #0078b8 100%)",
      }}
    >
      <AmbientWaveBackground />

      {/* ─── Content ─── */}
      <div
        className={`relative z-10 max-w-3xl mx-auto px-4 sm:px-6 transition-all duration-300 ${
          isCompact ? "py-4 sm:py-5 md:py-6" : "py-8 sm:py-14 md:py-16"
        }`}
      >
        {/* ─── Breadcrumb ─── */}
        <div className={`flex items-center gap-1.5 ${isCompact ? "mb-2 sm:mb-3" : "mb-4 sm:mb-5"}`}>
          <span
            className="text-white/40 hover:text-white/60 transition-colors cursor-pointer"
            style={{ fontSize: 12 }}
          >
            Home
          </span>
          <ChevronRight className="w-3 h-3 text-white/25" />
          <span
            className="text-white/65"
            style={{ fontSize: 12, fontWeight: 500 }}
          >
            Enterprise Search
          </span>
        </div>

        {/* Heading */}
        <h1
          className={`text-white ${isCompact ? "mb-1.5 sm:mb-2" : "mb-2 sm:mb-3"}`}
          style={{
            fontSize: isCompact ? "clamp(20px, 3.2vw, 24px)" : "clamp(22px, 4vw, 30px)",
            fontWeight: 600,
            lineHeight: 1.25,
          }}
        >
          Find anything across Barclays
        </h1>
        <p
          className={`text-white/50 max-w-lg ${isCompact ? "mb-3 sm:mb-4" : "mb-5 sm:mb-7"}`}
          style={{
            fontSize: isCompact ? "clamp(12px, 1.7vw, 13px)" : "clamp(13px, 2vw, 15px)",
            lineHeight: 1.6,
          }}
        >
          Search across policies, colleagues, files, sites and more — all in one
          place.
        </p>

        {/* ─── Search Box ─── */}
        <div className="flex items-stretch sm:items-center gap-2.5">
          <div
            className={`search-box-wrapper flex-1 ${isActive ? "is-active" : ""}`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <div
              className={`search-box-inner flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 px-3 sm:px-5 ${
                isCompact ? "py-2" : "py-3"
              }`}
            >
              {/* Input row */}
              <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                <Search
                  className={`w-4 sm:w-5 h-4 sm:h-5 shrink-0 transition-colors duration-300 ${
                    isActive ? "text-[#0078b8]" : "text-[#9ca8b8]"
                  }`}
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  onKeyDown={(e) => e.key === "Enter" && onSearch()}
                  placeholder="Search policies, colleagues, files or sites…"
                  className="flex-1 bg-transparent outline-none text-[#1a2b4a] placeholder-[#b0b9c6] min-w-0"
                  style={{ fontSize: 14 }}
                />
              </div>

              {/* Buttons row */}
              <div className="flex items-center gap-2 shrink-0">
                {/* Search Button */}
                <button
                  onClick={onSearch}
                  className="flex items-center justify-center gap-2 bg-[#0078b8] hover:bg-[#006199] active:scale-[0.97] text-white px-4 sm:px-5 py-2 rounded-lg transition-all duration-200 flex-1 sm:flex-none hover:shadow-[0_2px_12px_-2px_rgba(0,120,184,0.4)]"
                  style={{ fontSize: 13.5, fontWeight: 500 }}
                >
                  <Search className="w-4 h-4" />
                  Search
                </button>

                {/* AI Mode Button */}
                <button
                  className="group relative flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg shrink-0 overflow-hidden transition-all duration-200 active:scale-[0.97] hover:shadow-[0_2px_12px_-2px_rgba(124,58,237,0.2)]"
                  style={{
                    background:
                      "linear-gradient(135deg, #f0f4ff 0%, #ede9fe 50%, #f0f4ff 100%)",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#5b4fc4",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background:
                        "linear-gradient(135deg, #e0d8ff 0%, #d6e4ff 50%, #e0d8ff 100%)",
                    }}
                  />
                  <Sparkles
                    className="w-3.5 h-3.5 relative z-10 group-hover:scale-110 transition-transform duration-200"
                    style={{ color: "#7c3aed" }}
                  />
                  <span className="relative z-10 hidden sm:inline">AI Mode</span>
                  <span className="relative z-10 sm:hidden">AI</span>
                </button>
              </div>
            </div>
          </div>

          {/* Preview Panel Trigger — outside search box */}
          {hasSearched && onTogglePreviewPanel && (
            <button
              onClick={onTogglePreviewPanel}
              className="group relative w-10 h-10 rounded-full flex items-center justify-center shrink-0 overflow-hidden transition-all duration-300 active:scale-[0.93] hover:shadow-[0_2px_16px_-4px_rgba(109,40,217,0.35)]"
              style={{
                background: "linear-gradient(135deg, #ede9fe 0%, #dbeafe 50%, #e0e7ff 100%)",
              }}
              title="State Preview Panel"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: "linear-gradient(135deg, #c4b5fd 0%, #93c5fd 50%, #a5b4fc 100%)",
                }}
              />
              <Settings className="w-4 h-4 relative z-10 text-[#6d28d9] group-hover:text-white transition-colors duration-300 group-hover:rotate-90" style={{ transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), color 0.3s ease" }} />
            </button>
          )}
        </div>

        {/* ─── Suggested search chips ─── */}
        {!isCompact && (
          <div className="flex items-center gap-2 mt-3 sm:mt-3.5 ml-0.5 flex-wrap">
            <span
              className="text-white/35 shrink-0"
              style={{ fontSize: 11.5 }}
            >
              Suggested:
            </span>
            {suggestedChips.map((chip) => (
              <button
                key={chip}
                onClick={() => {
                  setQuery(chip);
                  onSearch(chip);
                }}
                className="px-3 py-1 rounded-full text-white/60 hover:text-white hover:bg-white/12 transition-all duration-200 border border-white/12 hover:border-white/25 active:scale-[0.96]"
                style={{ fontSize: 11.5, backdropFilter: "blur(4px)" }}
              >
                {chip}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
