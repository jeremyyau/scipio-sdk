"use client";

import React, { useState } from "react";

interface ComparatorProps {
  humanContent: React.ReactNode;
  rawScrambledText: string;
  originalText: string;
}

export function ScipioComparator({
  humanContent,
  rawScrambledText,
  originalText,
}: ComparatorProps) {
  const [viewMode, setViewMode] = useState<"side-by-side" | "human" | "scraper">("side-by-side");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(rawScrambledText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ marginTop: "2rem" }}>
      {/* 視角切換控制條 */}
      <div
        style={{
          display: "flex",
          gap: "0.5rem",
          marginBottom: "1rem",
          background: "#f1f5f9",
          padding: "0.4rem",
          borderRadius: "8px",
          width: "fit-content",
        }}
      >
        <button
          onClick={() => setViewMode("side-by-side")}
          style={{
            padding: "0.5rem 1rem",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: 600,
            background: viewMode === "side-by-side" ? "#0f172a" : "transparent",
            color: viewMode === "side-by-side" ? "#fff" : "#64748b",
            transition: "all 0.2s",
          }}
        >
          ⚖️ 並排對比 (Side-by-Side)
        </button>
        <button
          onClick={() => setViewMode("human")}
          style={{
            padding: "0.5rem 1rem",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: 600,
            background: viewMode === "human" ? "#0f172a" : "transparent",
            color: viewMode === "human" ? "#fff" : "#64748b",
            transition: "all 0.2s",
          }}
        >
          👁️ 人類肉眼視角 (Human Rendered)
        </button>
        <button
          onClick={() => setViewMode("scraper")}
          style={{
            padding: "0.5rem 1rem",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: 600,
            background: viewMode === "scraper" ? "#0f172a" : "transparent",
            color: viewMode === "scraper" ? "#fff" : "#64748b",
            transition: "all 0.2s",
          }}
        >
          🤖 爬蟲採集視角 (Scraper Dump)
        </button>
      </div>

      {/* 顯示區域 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: viewMode === "side-by-side" ? "1fr 1fr" : "1fr",
          gap: "1.5rem",
        }}
      >
        {/* 人類視角卡片 */}
        {(viewMode === "side-by-side" || viewMode === "human") && (
          <div
            style={{
              padding: "1.25rem",
              background: "#ffffff",
              border: "2px solid #10b981",
              borderRadius: "10px",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "0.75rem",
                paddingBottom: "0.5rem",
                borderBottom: "1px solid #e2e8f0",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  color: "#059669",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                }}
              >
                ✅ 人類肉眼視角 (視覺排版 100% 正常)
              </span>
              <span
                style={{
                  fontSize: "0.75rem",
                  background: "#d1fae5",
                  color: "#065f46",
                  padding: "0.2rem 0.5rem",
                  borderRadius: "999px",
                  fontWeight: 600,
                }}
              >
                CSS Order Active
              </span>
            </div>
            <div style={{ fontSize: "1.05rem", lineHeight: "1.7", color: "#1e293b" }}>
              {humanContent}
            </div>
          </div>
        )}

        {/* 爬蟲視角卡片 */}
        {(viewMode === "side-by-side" || viewMode === "scraper") && (
          <div
            style={{
              padding: "1.25rem",
              background: "#0f172a",
              border: "2px solid #ef4444",
              borderRadius: "10px",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.05)",
              color: "#f8fafc",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "0.75rem",
                paddingBottom: "0.5rem",
                borderBottom: "1px solid #334155",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  color: "#f87171",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                }}
              >
                ⚠️ 爬蟲抓取到的 Raw Text (亂序 + 蜜罐假字)
              </span>
              <button
                onClick={handleCopy}
                style={{
                  fontSize: "0.75rem",
                  background: copied ? "#22c55e" : "#334155",
                  color: "#fff",
                  border: "none",
                  padding: "0.25rem 0.6rem",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                {copied ? "已複製！" : "複製爬蟲文本"}
              </button>
            </div>
            <div
              style={{
                fontFamily: "ui-monospace, monospace",
                fontSize: "0.9rem",
                lineHeight: "1.6",
                color: "#fca5a5",
                background: "#1e293b",
                padding: "0.75rem",
                borderRadius: "6px",
                maxHeight: "220px",
                overflowY: "auto",
                wordBreak: "break-all",
              }}
            >
              {rawScrambledText}
            </div>
            <div
              style={{
                marginTop: "0.75rem",
                fontSize: "0.8rem",
                color: "#94a3b8",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>爬蟲解析價值 (ROI)：📉 趨近於零</span>
              <span>蜜罐誘餌比例：~30%</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
