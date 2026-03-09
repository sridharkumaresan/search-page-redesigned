import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import barclaysLogo from "@/assets/9444525c6522d953b13db239719b647396d55c39.png";

const navItems = [
  { label: "Home", active: false },
  { label: "News & Updates", active: false },
  { label: "Our Organisation", active: false, hasDropdown: true },
  { label: "Tools & Resources", active: false, hasDropdown: true },
  { label: "People", active: false },
  { label: "Search", active: true },
];

export function CorporateNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-[#e1e5ea] shadow-[0_1px_3px_rgba(0,0,0,0.04)] relative z-40">
      <div className="px-4 sm:px-6 flex items-center h-12 sm:h-14">
        {/* Logo */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <img
              src={barclaysLogo}
              alt="Barclays"
              className="h-6 sm:h-8 w-auto object-contain"
            />
            <div className="flex flex-col">
              <span
                className="text-[#1a2b4a] tracking-wide"
                style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.2 }}
              >
                Barclays
              </span>
              <span
                className="text-[#6b7a90] hidden sm:block"
                style={{ fontSize: 10, letterSpacing: "0.08em", lineHeight: 1 }}
              >
                INTRANET
              </span>
            </div>
          </div>
          <div className="w-px h-6 sm:h-7 bg-[#e1e5ea] ml-1 sm:ml-2 hidden sm:block" />
        </div>

        {/* Nav Items — left-aligned after logo */}
        <div className="hidden lg:flex items-center gap-0.5 ml-3">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`px-3.5 py-2 rounded-md flex items-center gap-1 transition-all ${
                item.active
                  ? "bg-[#00aeef]/8 text-[#0078b8]"
                  : "text-[#3d4f6a] hover:bg-[#f4f6f9] hover:text-[#1a2b4a]"
              }`}
              style={{ fontSize: 13.5, fontWeight: item.active ? 600 : 400 }}
            >
              {item.label}
              {item.hasDropdown && (
                <ChevronDown className="w-3.5 h-3.5 opacity-50" />
              )}
            </button>
          ))}
        </div>

        {/* Spacer to push hamburger to right on mobile */}
        <div className="flex-1" />

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-md text-[#3d4f6a] hover:bg-[#f4f6f9] transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile nav drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#edf0f4] bg-white px-4 py-3 space-y-1 absolute left-0 right-0 top-full shadow-[0_8px_24px_-4px_rgba(0,0,0,0.1)] z-50">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setMobileOpen(false)}
              className={`w-full text-left px-4 py-2.5 rounded-lg flex items-center justify-between transition-colors ${
                item.active
                  ? "bg-[#00aeef]/8 text-[#0078b8]"
                  : "text-[#3d4f6a] hover:bg-[#f4f6f9]"
              }`}
              style={{ fontSize: 14, fontWeight: item.active ? 600 : 400 }}
            >
              {item.label}
              {item.hasDropdown && (
                <ChevronDown className="w-4 h-4 opacity-40" />
              )}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
