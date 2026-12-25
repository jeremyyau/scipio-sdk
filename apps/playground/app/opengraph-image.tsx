import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "SCIPIO SDK: Zero-Hydration Anti-Scraping Defense for React Server Components";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#070a11",
          backgroundImage:
            "radial-gradient(circle at 20% 0%, rgba(56, 189, 248, 0.18), transparent 55%), radial-gradient(circle at 85% 100%, rgba(244, 63, 94, 0.14), transparent 50%)",
          color: "#f1f5f9",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "999px",
                backgroundColor: "#38bdf8",
              }}
            />
            <span
              style={{
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "#38bdf8",
              }}
            >
              SCIPIO SDK
            </span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(56, 189, 248, 0.35)",
              backgroundColor: "rgba(56, 189, 248, 0.1)",
              color: "#7dd3fc",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Zero-Hydration RSC Protocol
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#f8fafc",
            }}
          >
            Stop LLM Scrapers With 0 KB Client JS.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              lineHeight: 1.4,
              color: "#94a3b8",
            }}
          >
            30s HMAC-SHA256 DOM permutation, Markov honeypot decoys, and native
            CSS order reassembly with 100% SEO preserved.
          </div>
        </div>

        {/* Red vs Blue visual preview */}
        <div style={{ display: "flex", gap: "20px", width: "100%" }}>
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              padding: "20px 24px",
              borderRadius: "14px",
              backgroundColor: "#0d1220",
              border: "1px solid rgba(16, 185, 129, 0.4)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#34d399",
                  letterSpacing: "0.04em",
                }}
              >
                HUMAN BROWSER VIEW
              </span>
              <span style={{ fontSize: "14px", color: "#6ee7b7" }}>
                CSS order · 0 KB JS
              </span>
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "19px",
                lineHeight: 1.45,
                color: "#e2e8f0",
              }}
            >
              Exclusive paywalled prose renders cleanly for humans and search
              engines.
            </div>
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              padding: "20px 24px",
              borderRadius: "14px",
              backgroundColor: "#090d16",
              border: "1px solid rgba(244, 63, 94, 0.45)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#fb7185",
                  letterSpacing: "0.04em",
                }}
              >
                SCRAPER / LLM HARVESTER VIEW
              </span>
              <span style={{ fontSize: "14px", color: "#fda4af" }}>
                HMAC + Markov Decoys
              </span>
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "18px",
                lineHeight: 1.45,
                color: "#fda4af",
                fontFamily: "monospace",
              }}
            >
              prose.engines cleanly[decoy] paywalled Exclusive humans renders
              search
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148, 163, 184, 0.18)",
            paddingTop: "18px",
          }}
        >
          <div style={{ display: "flex", gap: "16px", fontSize: "17px", color: "#cbd5e1" }}>
            <span>0 KB Client JS</span>
            <span style={{ color: "#475569" }}>•</span>
            <span>Native CJK & Emoji</span>
            <span style={{ color: "#475569" }}>•</span>
            <span>GPL-3.0 / Commercial</span>
          </div>
          <span
            style={{
              fontSize: "20px",
              fontWeight: 700,
              color: "#38bdf8",
              fontFamily: "monospace",
            }}
          >
            scipio.kwokyingfai.com
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
