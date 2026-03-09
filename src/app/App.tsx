import { useState, useRef, useEffect } from "react";
import { SharePointHeader } from "./components/SharePointHeader";
import { CorporateNav } from "./components/CorporateNav";
import { HeroSearch } from "./components/HeroSearch";
import { StickySearch } from "./components/StickySearch";
import { SearchTabs } from "./components/SearchTabs";
import { SearchResults, GlobalEmptyState } from "./components/SearchResults";
import { SearchLandingPage } from "./components/SearchLandingPage";

export default function App() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [hasSearched, setHasSearched] = useState(false);
  const [showGlobalEmpty, setShowGlobalEmpty] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const [previewPanelOpen, setPreviewPanelOpen] = useState(false);

  const heroSentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = heroSentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowSticky(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "-1px 0px 0px 0px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const handleSearch = (overrideQuery?: string | unknown) => {
    const searchTerm = typeof overrideQuery === "string" ? overrideQuery : query;
    if (searchTerm.trim()) {
      if (typeof overrideQuery === "string") setQuery(overrideQuery);
      setHasSearched(true);
      setShowGlobalEmpty(false);
    }
  };

  const handleQuickSearch = (term: string) => {
    setQuery(term);
    setHasSearched(true);
    setShowGlobalEmpty(false);
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-[#f7f9fc]"
      style={{ fontFamily: "'Albert Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
    >
      {/* Sticky search bar */}
      <StickySearch
        query={query}
        setQuery={setQuery}
        onSearch={handleSearch}
        visible={showSticky}
        hasSearched={hasSearched}
        onTogglePreviewPanel={() => setPreviewPanelOpen(p => !p)}
      />

      <SharePointHeader />
      <CorporateNav />
      <HeroSearch query={query} setQuery={setQuery} onSearch={handleSearch} hasSearched={hasSearched} onTogglePreviewPanel={() => setPreviewPanelOpen(p => !p)} />

      {/* Sentinel div — when this scrolls out of view, sticky appears */}
      <div ref={heroSentinelRef} className="h-0 w-full" />

      {hasSearched ? (
        <>
          <SearchTabs activeTab={activeTab} setActiveTab={setActiveTab} />

          <SearchResults
            query={query}
            globalEmpty={showGlobalEmpty}
            previewPanelOpen={previewPanelOpen}
            onClosePreviewPanel={() => setPreviewPanelOpen(false)}
            showGlobalEmpty={showGlobalEmpty}
            onToggleGlobalEmpty={() => setShowGlobalEmpty(g => !g)}
          />
        </>
      ) : (
        <SearchLandingPage onQuickSearch={handleQuickSearch} />
      )}
    </div>
  );
}