"use client";

import React, { useState } from "react";

export interface ObfuscatedNode {
  text: string;
  order: number;
  isDecoy: boolean;
}

interface Preset {
  id: string;
  label: string;
  locale: string;
  content: string;
}

const PRESETS: Preset[] = [
  {
    id: "en",
    label: "English (Paywall)",
    locale: "en",
    content:
      "Exclusive Institutional Report: Automated LLM crawlers strip paywalled research at near-zero marginal cost. SCIPIO eliminates client-side decryption keys entirely by shifting DOM layout order on the server and injecting frequency-matched Markov decoys—destroying scraper ROI while preserving 100% SEO.",
  },
  {
    id: "zh",
    label: "繁體中文 (小說)",
    locale: "zh-HK",
    content:
      "深夜的維多利亞港被濃霧籠罩，只有數據中心機櫃的冷光仍在閃爍。傳統防盜文系統依賴前端字體或 JavaScript 解密，卻始終無法阻止逆向工程；SCIPIO 協議在伺服器端以純 CSS 視覺重排與馬可夫蜜罐徹底瓦解爬蟲採集！",
  },
  {
    id: "ja",
    label: "日本語 + Emoji",
    locale: "ja-JP",
    content:
      "🔐 SCIPIOプロトコルは、Intl.Segmenterにより日本語・中国語・絵文字🚀を壊すことなくサーバー側でDOM順序を攪乱し、クライアントJSゼロでスクレイピング対策と100%のSEOを両立します。",
  },
];

interface ComparatorProps {
  initialText: string;
  initialRawScrambledText: string;
  initialNodes: ObfuscatedNode[];
  initialHumanContent: React.ReactNode;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildHtmlPreview(nodes: ObfuscatedNode[]): string {
  const inner = nodes
    .slice(0, 36)
    .map((n) =>
      n.isDecoy
        ? `<span aria-hidden="true" style="opacity:0;width:0;position:absolute">${escapeHtml(n.text)}</span>`
        : `<span style="order:${n.order}">${escapeHtml(n.text)}</span>`,
    )
    .join("");
  const suffix = nodes.length > 36 ? `\n  <!-- ... +${nodes.length - 36} more nodes -->` : "";
  return `<span class="scipio-stage" style="display:inline-flex;flex-wrap:wrap">\n  ${inner}${suffix}\n</span>`;
}

export function ScipioComparator({
  initialText,
  initialRawScrambledText,
  initialNodes,
  initialHumanContent,
}: ComparatorProps) {
  const [activePreset, setActivePreset] = useState<string>("en");
  const [inputText, setInputText] = useState<string>(initialText);
  const [locale, setLocale] = useState<string>("en");
  const [mode, setMode] = useState<"word" | "char" | "sentence">("word");
  const [decoyDensity, setDecoyDensity] = useState<number>(0.3);

  const [nodes, setNodes] = useState<ObfuscatedNode[]>(initialNodes);
  const [rawScrambledText, setRawScrambledText] = useState<string>(
    initialRawScrambledText,
  );
  const [isCustomRun, setIsCustomRun] = useState<boolean>(false);
  const [scraperTab, setScraperTab] = useState<"text" | "html">("text");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const decoyCount = nodes.filter((n) => n.isDecoy).length;
  const realCount = nodes.length - decoyCount;

  const runServerObfuscation = async (params?: {
    content?: string;
    mode?: "word" | "char" | "sentence";
    decoyDensity?: number;
    locale?: string;
  }) => {
    const targetContent = params?.content ?? inputText;
    const targetMode = params?.mode ?? mode;
    const targetDensity = params?.decoyDensity ?? decoyDensity;
    const targetLocale = params?.locale ?? locale;

    if (!targetContent.trim()) {
      setError("Enter some text to obfuscate.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/obfuscate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: targetContent,
          mode: targetMode,
          decoyDensity: targetDensity,
          locale: targetLocale,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to obfuscate text.");
      }
      setNodes(data.nodes);
      setRawScrambledText(data.rawScrambledText);
      setIsCustomRun(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setLoading(false);
    }
  };

  const handlePresetClick = (preset: Preset) => {
    setActivePreset(preset.id);
    setInputText(preset.content);
    setLocale(preset.locale);
    void runServerObfuscation({
      content: preset.content,
      locale: preset.locale,
    });
  };

  const scraperOutput =
    scraperTab === "text" ? rawScrambledText : buildHtmlPreview(nodes);

  const handleCopyScraper = async () => {
    try {
      await navigator.clipboard.writeText(scraperOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="demo-shell">
      <div className="demo-controls">
        <div className="segmented" role="tablist" aria-label="Language presets">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`seg-btn ${activePreset === preset.id ? "active" : ""}`}
              onClick={() => handlePresetClick(preset)}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="demo-params" style={{ marginBottom: 0 }}>
          <label>
            Mode:{" "}
            <select
              className="demo-select"
              value={mode}
              onChange={(e) => {
                const nextMode = e.target.value as "word" | "char" | "sentence";
                setMode(nextMode);
                void runServerObfuscation({ mode: nextMode });
              }}
            >
              <option value="word">word (balanced)</option>
              <option value="char">char (maximum entropy)</option>
              <option value="sentence">sentence (lightweight)</option>
            </select>
          </label>

          <label>
            Honeypots:{" "}
            <select
              className="demo-select"
              value={decoyDensity}
              onChange={(e) => {
                const nextDensity = Number(e.target.value);
                setDecoyDensity(nextDensity);
                void runServerObfuscation({ decoyDensity: nextDensity });
              }}
            >
              <option value={0.1}>10% decoys</option>
              <option value={0.3}>30% decoys</option>
              <option value={0.5}>50% decoys</option>
            </select>
          </label>
        </div>
      </div>

      <div className="demo-input-row">
        <textarea
          className="demo-textarea"
          value={inputText}
          maxLength={1500}
          placeholder="Paste your own paywalled article or novel paragraph here..."
          onChange={(e) => {
            setActivePreset("custom");
            setInputText(e.target.value);
          }}
        />
        <button
          type="button"
          className="btn btn-primary"
          disabled={loading}
          onClick={() => void runServerObfuscation()}
        >
          {loading ? "Obfuscating..." : "Run on Server"}
        </button>
      </div>

      {error && (
        <p style={{ color: "#fb7185", fontSize: "0.86rem", marginTop: "-0.5rem" }}>
          {error}
        </p>
      )}

      <div className="compare-grid">
        {/* Human View */}
        <div className="compare-card human">
          <div className="card-head">
            <strong style={{ fontSize: "0.94rem" }}>
              Human Browser View (Legible)
            </strong>
            <span className="badge-green">CSS order · 0 KB JS</span>
          </div>

          <div className="human-stage">
            {!isCustomRun ? (
              initialHumanContent
            ) : (
              <span
                className="scipio-stage"
                style={{ display: "inline-flex", flexWrap: "wrap" }}
              >
                {nodes.map((node, idx) =>
                  node.isDecoy ? (
                    <span
                      key={`d-${idx}`}
                      aria-hidden="true"
                      tabIndex={-1}
                      style={{
                        position: "absolute",
                        width: 0,
                        height: 0,
                        opacity: 0,
                        pointerEvents: "none",
                      }}
                    >
                      {node.text}
                    </span>
                  ) : (
                    <span
                      key={`n-${idx}`}
                      style={{ order: node.order, whiteSpace: "pre-wrap" }}
                    >
                      {node.text}
                    </span>
                  ),
                )}
              </span>
            )}
          </div>

          <div className="stat-strip">
            <span>SEO Indexation: 100% Native</span>
            <span>Hydration Overhead: 0 ms</span>
          </div>
        </div>

        {/* Scraper View */}
        <div className="compare-card scraper">
          <div className="card-head">
            <strong style={{ fontSize: "0.94rem", color: "#fecdd3" }}>
              Scraper / LLM Harvester View
            </strong>
            <div style={{ display: "flex", gap: "0.4rem", alignItems: "center", flexShrink: 0 }}>
              <button
                type="button"
                className={`seg-btn ${scraperTab === "text" ? "active" : ""}`}
                style={{ padding: "0.22rem 0.55rem", fontSize: "0.74rem" }}
                onClick={() => setScraperTab("text")}
              >
                Raw Text
              </button>
              <button
                type="button"
                className={`seg-btn ${scraperTab === "html" ? "active" : ""}`}
                style={{ padding: "0.22rem 0.55rem", fontSize: "0.74rem" }}
                onClick={() => setScraperTab("html")}
              >
                HTML DOM
              </button>
              <button
                type="button"
                className="seg-btn"
                style={{
                  padding: "0.22rem 0.55rem",
                  fontSize: "0.74rem",
                  background: copied ? "#10b981" : "rgba(148,163,184,0.16)",
                  color: "#fff",
                }}
                onClick={handleCopyScraper}
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div className="scraper-box">{scraperOutput}</div>

          <div className="stat-strip">
            <span>
              Real Tokens: {realCount} · Decoys: {decoyCount}
            </span>
            <span className="badge-red">30s HMAC Rotation</span>
          </div>
        </div>
      </div>
    </div>
  );
}
