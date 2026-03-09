import {
  LayoutGrid,
  Bell,
  Settings,
  HelpCircle,
  ChevronDown,
} from "lucide-react";

export function SharePointHeader() {
  return (
    <header className="h-11 sm:h-12 bg-[#002d52] flex items-center justify-between px-3 sm:px-4 select-none">
      {/* Left side */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button className="text-white/70 hover:text-white transition-colors p-1.5 rounded hover:bg-white/10">
          <LayoutGrid className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
        </button>
        <span className="text-white/90 tracking-wide hidden sm:inline" style={{ fontSize: 14 }}>
          SharePoint
        </span>
      </div>

      {/* Center search — hidden on mobile */}
      <div className="flex-1 max-w-md mx-4 sm:mx-8 hidden md:block">
        <div className="bg-white/10 rounded-sm flex items-center px-3 py-1.5 gap-2 cursor-text hover:bg-white/15 transition-colors">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-white/50"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <span className="text-white/40" style={{ fontSize: 13 }}>
            Search in SharePoint
          </span>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-0.5 sm:gap-1">
        <button className="text-white/60 hover:text-white transition-colors p-1.5 sm:p-2 rounded hover:bg-white/10 hidden sm:flex">
          <HelpCircle className="w-4 h-4" />
        </button>
        <button className="text-white/60 hover:text-white transition-colors p-1.5 sm:p-2 rounded hover:bg-white/10 hidden sm:flex">
          <Settings className="w-4 h-4" />
        </button>
        <button className="text-white/60 hover:text-white transition-colors p-1.5 sm:p-2 rounded hover:bg-white/10 relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#e74856] rounded-full" />
        </button>
        <button className="ml-1 sm:ml-2 flex items-center gap-1.5 hover:bg-white/10 rounded px-1.5 sm:px-2 py-1 transition-colors">
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#0078d4] flex items-center justify-center">
            <span className="text-white" style={{ fontSize: 10, fontWeight: 600 }}>
              JD
            </span>
          </div>
          <ChevronDown className="w-3 h-3 text-white/50 hidden sm:block" />
        </button>
      </div>
    </header>
  );
}
