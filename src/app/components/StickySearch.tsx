import { useState, useRef, useEffect } from "react";
import { Search, Sparkles, X, Settings } from "lucide-react";
import barclaysLogo from "@/assets/9444525c6522d953b13db239719b647396d55c39.png";

export function StickySearch({
  query,
  setQuery,
  onSearch,
  visible,
  hasSearched = false,
  onTogglePreviewPanel,
}: {
  query: string;
  setQuery: (q: string) => void;
  onSearch: (overrideQuery?: string) => void;
  visible: boolean;
  hasSearched?: boolean;
  onTogglePreviewPanel?: () => void;
}) {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    if (visible) {
      setRendered(true);
    } else {
      const timeout = setTimeout(() => setRendered(false), 400);
      return () => clearTimeout(timeout);
    }
  }, [visible]);

  if (!rendered) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
      style={{
        transform: visible ? "translateY(0)" : "translateY(-100%)",
        opacity: visible ? 1 : 0,
        transition: "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease",
      }}
    >
      <div className="pointer-events-auto">
        <div
          className="relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #002040 0%, #003462 40%, #005a8c 100%)",
          }}
        >
          {/* Subtle dot pattern */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.04]"
            style={{
              backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 max-w-6xl mx-auto px-3 sm:px-5 py-2 sm:py-2.5 flex items-center gap-2 sm:gap-4">
            {/* Logo — hidden on very small screens */}
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <img
                src={barclaysLogo}
                alt="Barclays"
                className="h-5 sm:h-6 w-auto object-contain opacity-90"
              />
              <div className="w-px h-4 sm:h-5 bg-white/15" />
            </div>

            <div className="flex-1 flex items-center gap-2 sm:gap-2.5">
              {/* Search container */}
              <div
                className={`flex-1 flex items-center gap-2 sm:gap-2.5 rounded-lg sm:rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 ${
                  focused
                    ? "bg-white shadow-[0_4px_20px_-4px_rgba(0,90,140,0.3)]"
                    : "bg-white/95 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.1)]"
                }`}
              >
                <Search
                  className={`w-3.5 sm:w-4 h-3.5 sm:h-4 shrink-0 transition-colors duration-200 ${
                    focused ? "text-[#0078b8]" : "text-[#9ca8b8]"
                  }`}
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  onKeyDown={(e) => e.key === "Enter" && onSearch()}
                  placeholder="Search…"
                  className="flex-1 bg-transparent outline-none text-[#1a2b4a] placeholder-[#b0b9c6] min-w-0"
                  style={{ fontSize: 13 }}
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="p-0.5 rounded-full text-[#b0b9c6] hover:text-[#5a6b82] hover:bg-[#f0f2f5] transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}

                {/* Search button */}
                <button
                  onClick={onSearch}
                  className="flex items-center gap-1.5 bg-[#0078b8] hover:bg-[#006199] active:scale-[0.97] text-white px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-md sm:rounded-lg transition-all duration-200 shrink-0"
                  style={{ fontSize: 12, fontWeight: 500 }}
                >
                  <Search className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Search</span>
                </button>

                {/* AI button — hidden on small screens */}
                <button
                  className="hidden md:flex group relative items-center gap-1 px-3 py-1.5 rounded-lg shrink-0 overflow-hidden transition-all duration-200 active:scale-[0.97]"
                  style={{
                    background: "linear-gradient(135deg, #f0f4ff 0%, #ede9fe 50%, #f0f4ff 100%)",
                    fontSize: 12,
                    fontWeight: 500,
                    color: "#5b4fc4",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: "linear-gradient(135deg, #e0d8ff 0%, #d6e4ff 50%, #e0d8ff 100%)",
                    }}
                  />
                  <Sparkles
                    className="w-3 h-3 relative z-10 group-hover:scale-110 transition-transform duration-200"
                    style={{ color: "#7c3aed" }}
                  />
                  <span className="relative z-10">AI</span>
                </button>
              </div>

              {/* Preview panel trigger — outside search container */}
              {hasSearched && onTogglePreviewPanel && (
                <button
                  onClick={onTogglePreviewPanel}
                  className="group relative w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 overflow-hidden transition-all duration-300 active:scale-[0.93] hover:shadow-[0_2px_12px_-4px_rgba(109,40,217,0.3)]"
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
                  <Settings className="w-3.5 h-3.5 relative z-10 text-[#6d28d9] group-hover:text-white transition-colors duration-300 group-hover:rotate-90" style={{ transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), color 0.3s ease" }} />
                </button>
              )}
            </div>

            {/* Result summary — hidden on mobile/tablet */}
            <div className="hidden lg:flex items-center gap-1.5 shrink-0">
              <span className="text-white/40" style={{ fontSize: 11.5 }}>
                <span className="text-white/70" style={{ fontWeight: 500 }}>1,247</span> results
              </span>
            </div>
          </div>

          {/* Bottom accent line */}
          <div
            className="h-[2px] w-full"
            style={{
              background: "linear-gradient(90deg, transparent 0%, #4fc3f7 20%, #00e5ff 50%, #4fc3f7 80%, transparent 100%)",
              opacity: 0.4,
            }}
          />
        </div>
      </div>
    </div>
  );
}
