import { ChevronRight, Home } from "lucide-react";

export function Breadcrumb() {
  const items = [
    { label: "Home", icon: true },
    { label: "Search" },
    { label: "Results" },
  ];

  return (
    <div className="bg-white border-b border-[#edf0f4] px-6 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center gap-1.5">
        {items.map((item, i) => (
          <div key={item.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#c0c8d4]" />}
            <button
              className={`flex items-center gap-1 px-1.5 py-0.5 rounded transition-colors ${
                i === items.length - 1
                  ? "text-[#3d4f6a]"
                  : "text-[#8c97a8] hover:text-[#0078b8] hover:bg-[#f4f6f9]"
              }`}
              style={{
                fontSize: 12.5,
                fontWeight: i === items.length - 1 ? 500 : 400,
              }}
            >
              {item.icon && <Home className="w-3.5 h-3.5" />}
              {item.label}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
