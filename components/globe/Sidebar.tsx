"use client";
 
import { useGlobeStore } from "@/store/useGlobeStore";
 
export default function Sidebar() {
  const { selectedMarker, clearSelectedMarker } = useGlobeStore();
 
  return (
    <div
      className={`fixed top-0 right-0 h-full w-[320px] flex flex-col transform transition-transform duration-300 ease-in-out ${
        selectedMarker ? "translate-x-0" : "translate-x-full"
      }`}
      style={{ background: "#1a1f2e", borderLeft: "0.5px solid rgba(255,255,255,0.08)" }}
    >
      {selectedMarker && (
        <>
          {/* Header */}
          <div
            className="relative px-5 pt-5 pb-4"
            style={{ borderBottom: "0.5px solid rgba(255,255,255,0.07)" }}
          >
            <p
              className="text-[10px] font-medium tracking-widest uppercase mb-1.5"
              style={{ color: "#6ee7c0" }}
            >
              Location
            </p>
            <h2 className="text-[18px] font-medium leading-snug mb-1" style={{ color: "#e8eaf0" }}>
              {selectedMarker.name}
            </h2>
            <p className="text-[12px]" style={{ color: "rgba(255,255,255,0.35)" }}>
              {selectedMarker.region ?? "—"} · {selectedMarker.timezone ?? "—"}
            </p>
             {selectedMarker.visitedAt && (
              <p
                className="text-[11px] mt-1"
                style={{ color: "rgba(110,231,192,0.7)" }}
              >
                Visited: {new Date(selectedMarker.visitedAt).toDateString()}
              </p>
            )}
            <button
              onClick={clearSelectedMarker}
              aria-label="Close panel"
              className="absolute top-[18px] right-4 w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-150"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "0.5px solid rgba(255,255,255,0.10)",
                color: "rgba(255,255,255,0.5)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.12)";
                (e.currentTarget as HTMLButtonElement).style.color = "#e8eaf0";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.5)";
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
 
          {/* Body */}
          <div className="flex-1 overflow-y-auto px-5 py-4">
            {/* Description */}
            {selectedMarker.description && (
              <p
                className="text-[13px] leading-relaxed mb-5"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                {selectedMarker.description}
              </p>
            )}

            {/* Coordinate Cards */}
            <div className="grid grid-cols-2 gap-2 mb-5">
              <div
                className="rounded-lg px-3 py-2.5"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "0.5px solid rgba(255,255,255,0.07)",
                }}
              >
                <p
                  className="text-[10px] uppercase tracking-widest mb-1"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                >
                  Latitude
                </p>
                <p className="text-[15px] font-medium tabular-nums" style={{ color: "#6ee7c0" }}>
                  {selectedMarker.lat.toFixed(4)}°
                </p>
              </div>
              <div
                className="rounded-lg px-3 py-2.5"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "0.5px solid rgba(255,255,255,0.07)",
                }}
              >
                <p
                  className="text-[10px] uppercase tracking-widest mb-1"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                >
                  Longitude
                </p>
                <p className="text-[15px] font-medium tabular-nums" style={{ color: "#6ee7c0" }}>
                  {selectedMarker.lng.toFixed(4)}°
                </p>
              </div>
            </div>
 
            {/* Divider */}
            <div className="my-4" style={{ height: "0.5px", background: "rgba(255,255,255,0.07)" }} />
 
            {/* Meta Rows */}
            <div className="space-y-2.5">
              {selectedMarker.country && (
                <MetaRow icon={<GlobeIcon />} label="Country" value={selectedMarker.country} />
              )}
              {selectedMarker.population && (
                <MetaRow icon={<UsersIcon />} label="Population" value={selectedMarker.population} />
              )}
              {selectedMarker.elevation && (
                <MetaRow icon={<MountainIcon />} label="Elevation" value={selectedMarker.elevation} />
              )}
            </div>
 
            {/* Tags */}
            {selectedMarker.tags && selectedMarker.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-4">
                {selectedMarker.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2.5 py-0.5 rounded-full"
                    style={{
                      background: "rgba(110,231,192,0.10)",
                      border: "0.5px solid rgba(110,231,192,0.20)",
                      color: "#6ee7c0",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
 
          {/* Footer */}
          <div
            className="flex gap-2 px-5 py-3.5"
            style={{ borderTop: "0.5px solid rgba(255,255,255,0.07)" }}
          >
            <button
              className="flex-1 py-2 px-3.5 rounded-lg text-[13px] font-medium transition-colors duration-150"
              style={{
                background: "rgba(110,231,192,0.12)",
                border: "0.5px solid rgba(110,231,192,0.30)",
                color: "#6ee7c0",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.background = "rgba(110,231,192,0.20)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.background = "rgba(110,231,192,0.12)")
              }
            >
              Explore
            </button>
            <button
              className="py-2 px-3.5 rounded-lg text-[13px] transition-colors duration-150"
              style={{
                background: "transparent",
                border: "0.5px solid rgba(255,255,255,0.10)",
                color: "rgba(255,255,255,0.4)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.05)";
                (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.7)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.4)";
              }}
              onClick={clearSelectedMarker}
            >
              Close
            </button>
          </div>
        </>
      )}
    </div>
  );
}
 
/* ─── Sub-components ─── */
 
function MetaRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2 text-[12px]" style={{ color: "rgba(255,255,255,0.4)" }}>
      <span className="w-4 flex-shrink-0" style={{ color: "rgba(255,255,255,0.25)" }}>
        {icon}
      </span>
      <span>{label}</span>
      <span className="ml-auto" style={{ color: "rgba(255,255,255,0.7)" }}>
        {value}
      </span>
    </div>
  );
}
 
function GlobeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  );
}
 
function UsersIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  );
}
 
function MountainIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 3L3 21h18L14 8l-3 5-3-10z"/>
    </svg>
  );
}