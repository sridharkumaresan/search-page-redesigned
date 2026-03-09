import {
  Search,
  Globe,
  Users,
  FileText,
  Wrench,
  Newspaper,
  BookOpen,
  FolderOpen,
  Headset,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Clock,
  Star,
  Zap,
  Shield,
  HelpCircle,
} from "lucide-react";

const quickLinks = [
  { icon: Headset, label: "IT Service Desk", desc: "Password resets, equipment requests", color: "#3b82f6", bg: "#dbeafe" },
  { icon: Users, label: "People Directory", desc: "Find colleagues across the organisation", color: "#059669", bg: "#d1fae5" },
  { icon: FileText, label: "HR Policies", desc: "Leave, benefits, and workplace guidelines", color: "#ec4899", bg: "#fce7f3" },
  { icon: Wrench, label: "ServiceNow", desc: "Incidents, requests, and knowledge base", color: "#64748b", bg: "#e8ecf2" },
  { icon: Newspaper, label: "News & Updates", desc: "Latest announcements and stories", color: "#7c3aed", bg: "#ede9fe" },
  { icon: Globe, label: "Sites & Spaces", desc: "SharePoint sites and team hubs", color: "#0d9488", bg: "#ccfbf1" },
];

const trendingSearches = [
  "Password reset",
  "Leave policy 2026",
  "Laptop request",
  "Benefits enrollment",
  "VPN setup guide",
  "Expense report",
];

const recentUpdates = [
  { title: "Q1 2026 Town Hall — Registration Now Open", time: "2 hours ago", category: "Events" },
  { title: "Updated Travel & Expenses Policy", time: "1 day ago", category: "HR" },
  { title: "New AI Tools Available for All Colleagues", time: "3 days ago", category: "Technology" },
];

export function SearchLandingPage({ onQuickSearch }: { onQuickSearch: (term: string) => void }) {
  return (
    <div className="bg-[#f4f6f9] min-h-[50vh] px-3 sm:px-6 py-6 sm:py-10">
      <div className="max-w-5xl mx-auto">

        {/* Welcome hero */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#e1e5ea] mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#f59e0b]" />
            <span className="text-[#5a6b82]" style={{ fontSize: 12, fontWeight: 500 }}>Enterprise Search</span>
          </div>
          <h1 className="text-[#1a2b4a] mb-3" style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.3 }}>
            Find anything across Barclays
          </h1>
          <p className="text-[#6b7a90] max-w-lg mx-auto" style={{ fontSize: 14.5, lineHeight: 1.65 }}>
            Search across IT services, HR policies, people directory, SharePoint sites, files, news, and ServiceNow — all from one place.
          </p>
        </div>

        {/* How it works */}
        <div className="bg-white rounded-2xl border border-[#edf0f4] shadow-[0_1px_8px_rgba(0,0,0,0.04)] p-5 sm:p-8 mb-6 sm:mb-8">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#dbeafe] to-[#e0e7ff] flex items-center justify-center">
              <Zap className="w-4 h-4 text-[#3b82f6]" />
            </div>
            <h2 className="text-[#1a2b4a]" style={{ fontSize: 16, fontWeight: 600 }}>How search works</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                step: "1",
                icon: Search,
                title: "Type your query",
                desc: "Enter keywords in the search bar above. Use natural language — try \"laptop request\" or \"leave policy\".",
                color: "#3b82f6",
                bg: "#eff6ff",
              },
              {
                step: "2",
                icon: Globe,
                title: "Results load progressively",
                desc: "We search 7 enterprise systems simultaneously. Results appear as each system responds — no waiting for all sources.",
                color: "#0d9488",
                bg: "#f0fdfa",
              },
              {
                step: "3",
                icon: Shield,
                title: "Browse & refine",
                desc: "Results are grouped by source with colour-coded sections. Expand, collapse, or filter to find exactly what you need.",
                color: "#7c3aed",
                bg: "#f5f3ff",
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: item.bg }}>
                    <item.icon className="w-5 h-5" style={{ color: item.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-5 h-5 rounded-full flex items-center justify-center text-white shrink-0" style={{ backgroundColor: item.color, fontSize: 10, fontWeight: 700 }}>
                        {item.step}
                      </span>
                      <h3 className="text-[#1a2b4a]" style={{ fontSize: 13.5, fontWeight: 600 }}>{item.title}</h3>
                    </div>
                    <p className="text-[#6b7a90]" style={{ fontSize: 12.5, lineHeight: 1.55 }}>{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Source overview strip */}
          <div className="mt-6 pt-5 border-t border-[#f0f2f5]">
            <p className="text-[#8c97a8] mb-3" style={{ fontSize: 11.5, fontWeight: 500 }}>Sources we search</p>
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { icon: Headset, label: "IT & HR", color: "#3b82f6", bg: "#eff6ff" },
                { icon: Globe, label: "Sites", color: "#0d9488", bg: "#f0fdfa" },
                { icon: Newspaper, label: "News", color: "#7c3aed", bg: "#f5f3ff" },
                { icon: Wrench, label: "ServiceNow", color: "#64748b", bg: "#f4f6f9" },
                { icon: Users, label: "People", color: "#059669", bg: "#ecfdf5" },
                { icon: FolderOpen, label: "Files", color: "#d97706", bg: "#fffbeb" },
                { icon: BookOpen, label: "Resources", color: "#4f46e5", bg: "#eef2ff" },
              ].map((s) => (
                <span key={s.label} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#edf0f4]" style={{ backgroundColor: s.bg }}>
                  <s.icon className="w-3 h-3" style={{ color: s.color }} />
                  <span style={{ fontSize: 11.5, fontWeight: 500, color: s.color }}>{s.label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Two-column: Quick links + Trending/Recent */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 sm:gap-6">

          {/* Quick access — 3 cols */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-[#edf0f4] shadow-[0_1px_6px_rgba(0,0,0,0.03)] p-5 sm:p-6">
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-4 h-4 text-[#f59e0b]" />
                <h2 className="text-[#1a2b4a]" style={{ fontSize: 15, fontWeight: 600 }}>Quick access</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {quickLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => onQuickSearch(link.label)}
                    className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#f8f9fc] border border-transparent hover:border-[#edf0f4] transition-all text-left"
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform" style={{ backgroundColor: link.bg }}>
                      <link.icon className="w-4.5 h-4.5" style={{ color: link.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[#1a2b4a] group-hover:text-[#0078b8] transition-colors" style={{ fontSize: 13, fontWeight: 600 }}>{link.label}</p>
                      <p className="text-[#9ca8b8]" style={{ fontSize: 11.5, lineHeight: 1.4 }}>{link.desc}</p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#c0c8d4] group-hover:text-[#0078b8] transition-all mt-1.5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right sidebar — 2 cols */}
          <div className="lg:col-span-2 space-y-5">
            {/* Trending searches */}
            <div className="bg-white rounded-2xl border border-[#edf0f4] shadow-[0_1px_6px_rgba(0,0,0,0.03)] p-5">
              <div className="flex items-center gap-2 mb-3.5">
                <TrendingUp className="w-4 h-4 text-[#0d9488]" />
                <h3 className="text-[#1a2b4a]" style={{ fontSize: 14, fontWeight: 600 }}>Trending searches</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => onQuickSearch(term)}
                    className="px-3 py-1.5 rounded-lg bg-[#f4f6f9] text-[#3d4f6a] hover:bg-[#edf0f4] hover:text-[#1a2b4a] transition-colors border border-[#edf0f4]"
                    style={{ fontSize: 12, fontWeight: 500 }}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Recent updates */}
            <div className="bg-white rounded-2xl border border-[#edf0f4] shadow-[0_1px_6px_rgba(0,0,0,0.03)] p-5">
              <div className="flex items-center gap-2 mb-3.5">
                <Clock className="w-4 h-4 text-[#6366f1]" />
                <h3 className="text-[#1a2b4a]" style={{ fontSize: 14, fontWeight: 600 }}>Recent updates</h3>
              </div>
              <div className="space-y-3">
                {recentUpdates.map((item) => (
                  <div key={item.title} className="group cursor-pointer">
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00aeef] mt-2 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-[#1a2b4a] group-hover:text-[#0078b8] transition-colors truncate" style={{ fontSize: 12.5, fontWeight: 500, lineHeight: 1.4 }}>{item.title}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[#9ca8b8]" style={{ fontSize: 11 }}>{item.time}</span>
                          <span className="text-[#d0d5dd]">·</span>
                          <span className="text-[#6b7a90]" style={{ fontSize: 11, fontWeight: 500 }}>{item.category}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Help card */}
            <div className="bg-gradient-to-br from-[#eef2ff] to-[#e0e7ff] rounded-2xl border border-[#c7d2fe]/50 p-5">
              <div className="flex items-center gap-2 mb-2">
                <HelpCircle className="w-4 h-4 text-[#4f46e5]" />
                <h3 className="text-[#1a2b4a]" style={{ fontSize: 14, fontWeight: 600 }}>Need help?</h3>
              </div>
              <p className="text-[#6b7a90] mb-3" style={{ fontSize: 12.5, lineHeight: 1.55 }}>
                Can&apos;t find what you need? Contact the support team for assistance.
              </p>
              <button className="w-full bg-[#4f46e5] hover:bg-[#4338ca] text-white py-2 rounded-lg transition-colors" style={{ fontSize: 13, fontWeight: 500 }}>
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
