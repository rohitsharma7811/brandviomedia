import { ImageResponse } from "next/og";

export const alt = "Brandvio Media — From Figma to a website that wins clients";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

// preview card shown when the site link is shared on LinkedIn, WhatsApp, X, Slack…
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0B0E14", color: "#F5F7FB" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#5B8CFF" />
                <stop offset="1" stopColor="#8A5CFF" />
              </linearGradient>
            </defs>
            <rect x="4" y="4" width="92" height="92" rx="26" fill="url(#g)" />
            <path d="M24 30 Q24 24 30 26 L50 33 L70 26 Q76 24 76 30 L54 76 Q50 84 46 76 Z" fill="#FFFFFF" />
            <circle cx="50" cy="44" r="6.5" fill="#7274FF" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: 1 }}>BRANDVIO</span>
            <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: 6, color: "#9C7BFF", marginTop: 6 }}>MEDIA</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2 }}>
          <span>From Figma to a website</span>
          <span style={{ backgroundImage: "linear-gradient(135deg, #7AA2FF, #A98BFF)", backgroundClip: "text", color: "transparent" }}>that wins clients.</span>
        </div>
        <div style={{ fontSize: 30, color: "#A3ABC2", display: "flex" }}>13+ years · 50+ websites delivered · Clients worldwide</div>
      </div>
    ),
    size,
  );
}
