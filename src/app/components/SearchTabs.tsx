import {
  FileText,
  Users,
  Globe,
  Newspaper,
  Image,
  Video,
  type LucideIcon,
} from "lucide-react";

interface Tab {
  id: string;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  count: number;
}

const tabs: Tab[] = [
  { id: "all", label: "All Results", shortLabel: "All", icon: Globe, count: 1247 },
  { id: "documents", label: "Documents", shortLabel: "Docs", icon: FileText, count: 843 },
  { id: "people", label: "People", shortLabel: "People", icon: Users, count: 156 },
  { id: "news", label: "News", shortLabel: "News", icon: Newspaper, count: 89 },
  { id: "images", label: "Images", shortLabel: "Images", icon: Image, count: 124 },
  { id: "videos", label: "Videos", shortLabel: "Videos", icon: Video, count: 35 },
];

export function SearchTabs({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}) {
  return (
    <div className="bg-white border-b border-[#edf0f4] px-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center gap-0 sm:gap-0.5 overflow-x-auto scrollbar-none" style={{ scrollbarWidth: "none" }}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 sm:py-3 border-b-2 transition-all whitespace-nowrap ${
                isActive
                  ? "border-[#00aeef] text-[#0078b8]"
                  : "border-transparent text-[#6b7a90] hover:text-[#3d4f6a] hover:bg-[#f8f9fb]"
              }`}
              style={{ fontSize: 13, fontWeight: isActive ? 600 : 400 }}
            >
              <tab.icon
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                  isActive ? "text-[#00aeef]" : "text-[#9ca8b8]"
                }`}
              />
              {/* Full label on sm+, short on xs */}
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full hidden sm:inline ${
                  isActive
                    ? "bg-[#00aeef]/10 text-[#0078b8]"
                    : "bg-[#f0f2f5] text-[#8c97a8]"
                }`}
                style={{ fontSize: 11, fontWeight: 500 }}
              >
                {tab.count.toLocaleString()}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
