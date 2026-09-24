import { Scipio } from "scipio-sdk";
import { ScipioComparator } from "./comparator";

const secretKey =
  process.env.SCIPIO_SECRET_KEY || "local-playground-secret-key-12345";

const scipio = new Scipio({ secretKey });

export default function Page() {
  const sampleContent =
    "Project SCIPIO (Sovereignty Pre-emption & Isomorphic Obfuscation) is an enterprise-grade defense protocol for React Server Components. Traditional web scrapers and LLM data harvesters rely on predictable DOM trees. By dynamically shifting DOM order and injecting Markov-style honey decoys on the server, SCIPIO destroys scraper ROI while maintaining 100% SEO indexation. 專案採用純 CSS 視覺重排技術，完美相容粵語與繁體中文，且用戶端零水合負擔！";

  // 利用核心演算法獲取伺服器端渲染出的亂序文本（模擬爬蟲 raw text dump）
  const obfuscated = scipio.obfuscate(sampleContent, {
    mode: "word",
    decoyDensity: 0.3,
    locale: "zh-HK",
  });

  return (
    <main
      style={{
        padding: "3rem 1.5rem",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        maxWidth: "960px",
        margin: "0 auto",
        color: "#0f172a",
      }}
    >
      <header style={{ marginBottom: "2.5rem" }}>
        <div
          style={{
            display: "inline-block",
            fontSize: "0.85rem",
            fontWeight: 700,
            color: "#2563eb",
            background: "#eff6ff",
            padding: "0.3rem 0.75rem",
            borderRadius: "999px",
            marginBottom: "0.75rem",
          }}
        >
          Project SCIPIO Interactive Lab
        </div>
        <h1
          style={{
            fontSize: "2.25rem",
            fontWeight: 800,
            letterSpacing: "-0.025em",
            marginBottom: "0.5rem",
          }}
        >
          🛡️ Zero-Hydration Anti-Scraping Defense
        </h1>
        <p style={{ fontSize: "1.1rem", color: "#64748b" }}>
          Next.js App Router 伺服器端同構混淆協議 ── 爬蟲視角 vs 人類肉眼視角實時對照
        </p>
      </header>

      {/* 互動對比器 */}
      <ScipioComparator
        originalText={sampleContent}
        rawScrambledText={obfuscated.rawScrambledText}
        humanContent={
          <scipio.Text
            content={sampleContent}
            mode="word"
            decoyDensity={0.3}
            locale="zh-HK"
          />
        }
      />

      {/* 原理剖析區 */}
      <section
        style={{
          marginTop: "3rem",
          padding: "1.5rem",
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
        }}
      >
        <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem" }}>
          🔍 核心技術架構解析 (Architectural Blueprint)
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1rem",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "1rem",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
            }}
          >
            <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "#2563eb" }}>
              1. 伺服器端偽隨機置換
            </h3>
            <p style={{ fontSize: "0.875rem", color: "#64748b", marginTop: "0.4rem" }}>
              利用 <code>HMAC-SHA256(secretKey, timestamp/30s)</code> 產生暫態
              LyokoToken，透過 Mulberry32 PRNG + Fisher-Yates Shuffle 打亂文字節點。
            </p>
          </div>

          <div
            style={{
              background: "#fff",
              padding: "1rem",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
            }}
          >
            <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "#10b981" }}>
              2. 純 CSS 零水合還原
            </h3>
            <p style={{ fontSize: "0.875rem", color: "#64748b", marginTop: "0.4rem" }}>
              完全不依賴任何用戶端 JavaScript 解密腳本。瀏覽器排版引擎透過原生{" "}
              <code>order: X</code> 屬性於毫秒級完成視覺排版還原。
            </p>
          </div>

          <div
            style={{
              background: "#fff",
              padding: "1rem",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
            }}
          >
            <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "#ef4444" }}>
              3. 馬可夫語意蜜罐 (Decoys)
            </h3>
            <p style={{ fontSize: "0.875rem", color: "#64748b", marginTop: "0.4rem" }}>
              從原始文本採樣拼裝出頻率分佈完全一致的偽節點，並以{" "}
              <code>opacity: 0</code> 與 <code>aria-hidden</code> 隱藏，徹底污染 NLP 抓取資料庫。
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
