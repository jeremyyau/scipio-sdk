import { Scipio } from "scipio-sdk";
import { ScipioComparator } from "./comparator";
import { CopyCommand } from "./components/CopyCommand";

export const dynamic = "force-dynamic";

const secretKey =
  process.env.SCIPIO_SECRET_KEY || "scipio-public-playground-secret-key";

const scipio = new Scipio({ secretKey });

const CONTACT_EMAIL = "jeremyyau@kwokyingfai.com";
const STRIPE_PRO_URL =
  process.env.NEXT_PUBLIC_STRIPE_PRO_URL ||
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("SCIPIO SDK — Commercial Pro License ($99/mo)")}`;
const STRIPE_BUSINESS_URL =
  process.env.NEXT_PUBLIC_STRIPE_BUSINESS_URL ||
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("SCIPIO SDK — Business / Publisher License ($399/mo)")}`;
const ENTERPRISE_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("SCIPIO SDK — Enterprise Licensing Inquiry")}`;

const DEFAULT_SAMPLE =
  "Exclusive Institutional Report: Automated LLM crawlers strip paywalled research at near-zero marginal cost. SCIPIO eliminates client-side decryption keys entirely by shifting DOM layout order on the server and injecting frequency-matched Markov decoys—destroying scraper ROI while preserving 100% SEO.";

const QUICKSTART_CODE = `// app/articles/[slug]/page.tsx (React Server Component)
import { Scipio } from "scipio-sdk";

const scipio = new Scipio({
  secretKey: process.env.SCIPIO_SECRET_KEY!,
});

export default function ProtectedArticle({ content }: { content: string }) {
  return (
    <article>
      <scipio.Text
        content={content}
        mode="word"          // 'char' | 'word' | 'sentence'
        decoyDensity={0.3}   // 30% frequency-matched Markov honeypots
        locale="en"          // Supports CJK (zh-HK, ja-JP) & Emojis
      />
    </article>
  );
}`;

export default function Page() {
  const initialObfuscated = scipio.obfuscate(DEFAULT_SAMPLE, {
    mode: "word",
    decoyDensity: 0.3,
    locale: "en",
  });

  return (
    <>
      <nav className="navbar">
        <div className="container navbar-inner">
          <a href="#" className="brand">
            <span>SCIPIO SDK</span>
            <span className="brand-badge">v0.1 · RSC</span>
          </a>

          <div className="nav-links">
            <a href="#demo">Live Demo</a>
            <a href="#comparison">Benchmarks</a>
            <a href="#architecture">Architecture</a>
            <a href="#pricing">Pricing</a>
            <a
              href="https://zenodo.org/records/24890511"
              target="_blank"
              rel="noreferrer"
            >
              Whitepaper
            </a>
            <a
              href="https://github.com/JeremyYau/scipio-sdk"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>

          <a href="#pricing" className="nav-cta">
            Commercial License
          </a>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="container">
            <div className="eyebrow">
              <span>Zero-Hydration Anti-Scraping Protocol</span>
              <span>·</span>
              <span>Published on Zenodo</span>
            </div>

            <h1>
              Stop AI Scrapers &amp; LLM Harvesters —{" "}
              <span className="hero-gradient">
                Without Shipping JS Decryption or Breaking SEO
              </span>
            </h1>

            <p className="hero-sub">
              Traditional anti-scraping ships decryption logic to the browser
              where reverse-engineers break it in minutes.{" "}
              <strong>SCIPIO</strong> permutes DOM order purely on the server
              and restores legibility via native CSS Flexbox—leaving static
              scrapers and LLM harvesters with scrambled, honeypot-poisoned
              garbage.
            </p>

            <div className="hero-actions">
              <a href="#demo" className="btn btn-primary">
                Try Live Red-vs-Blue Demo
              </a>
              <a href="#pricing" className="btn btn-secondary">
                Commercial Licensing
              </a>
              <CopyCommand command="npm install scipio-sdk" />
            </div>

            <div className="pill-row">
              <span className="pill">0 KB Client JavaScript</span>
              <span className="pill">100% Googlebot SEO Safe</span>
              <span className="pill">30s HMAC-SHA256 Seed Rotation</span>
              <span className="pill">Native CJK &amp; Emoji via Intl.Segmenter</span>
              <span className="pill">Dual-Licensed (GPL-3.0 / Commercial)</span>
            </div>
          </div>
        </section>

        {/* LIVE DEMO */}
        <section id="demo" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-label">01 // Interactive Proof</div>
              <h2 className="section-title">
                Human Eyes vs. Automated Scraper — Live on Server
              </h2>
              <p className="section-desc">
                Paste your own paywalled article, switch languages, or adjust
                honeypot density. Every run executes live inside a Next.js
                Server Route with zero secret keys ever leaving the backend.
              </p>
            </div>

            <ScipioComparator
              initialText={DEFAULT_SAMPLE}
              initialRawScrambledText={initialObfuscated.rawScrambledText}
              initialNodes={initialObfuscated.nodes}
              initialHumanContent={
                <scipio.Text
                  content={DEFAULT_SAMPLE}
                  mode="word"
                  decoyDensity={0.3}
                  locale="en"
                />
              }
            />
          </div>
        </section>

        {/* COMPARISON */}
        <section id="comparison" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-label">02 // Cost &amp; Architecture Matrix</div>
              <h2 className="section-title">
                Enterprise-Grade Content Defense at a Fraction of WAF Pricing
              </h2>
              <p className="section-desc">
                Enterprise bot-management contracts start at $3,800–$5,000+/month.
                SCIPIO protects your text layer natively inside your React
                Server Components with zero latency penalty.
              </p>
            </div>

            <div className="table-wrap">
              <table className="bench-table">
                <thead>
                  <tr>
                    <th>Defense Strategy</th>
                    <th>Client JS Overhead</th>
                    <th>SEO Indexation</th>
                    <th>CJK &amp; Emoji</th>
                    <th>LLM Data Poisoning</th>
                    <th>Typical Monthly Cost</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="highlight">
                    <td>
                      <strong>SCIPIO SDK</strong>
                    </td>
                    <td className="ok">0 KB (Zero Hydration)</td>
                    <td className="ok">100% Native</td>
                    <td className="ok">Native Intl.Segmenter</td>
                    <td className="ok">Markov Decoy Injection</td>
                    <td className="ok">$0 OSS / $99–$399 Pro</td>
                  </tr>
                  <tr>
                    <td>JS Client Obfuscation</td>
                    <td className="bad">High (Keys exposed)</td>
                    <td className="warn">Degraded</td>
                    <td className="warn">Fragile</td>
                    <td className="bad">None</td>
                    <td>Engineering Maintenance</td>
                  </tr>
                  <tr>
                    <td>Dynamic Web Fonts</td>
                    <td className="warn">Heavy Font Payload</td>
                    <td className="bad">Broken / Garbled</td>
                    <td className="bad">Huge CJK Subsets</td>
                    <td className="bad">None</td>
                    <td>High CDN &amp; Build Cost</td>
                  </tr>
                  <tr>
                    <td>Enterprise Bot WAF (DataDome / CF Ent.)</td>
                    <td className="warn">Challenge Scripts</td>
                    <td className="ok">Preserved</td>
                    <td className="ok">N/A (Network Layer)</td>
                    <td className="bad">Block-only</td>
                    <td className="bad">$3,800 – $5,000+ / mo</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ARCHITECTURE */}
        <section id="architecture" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-label">03 // Protocol Pipeline</div>
              <h2 className="section-title">
                Drop-In Protection in Under 10 Lines of Code
              </h2>
              <p className="section-desc">
                Built on cryptographic time windows, deterministic PRNG
                permutation, and declarative CSS layout reordering.
              </p>
            </div>

            <div className="grid-3">
              <div className="arch-card">
                <div className="arch-num">STEP 01 // CRYPTO SEED</div>
                <h3>30s Ephemeral HMAC Window</h3>
                <p>
                  Derives a deterministic numeric seed from{" "}
                  <code>HMAC-SHA256(secretKey, floor(t / 30s))</code>. Every
                  30-second window emits a brand-new DOM permutation, breaking
                  static XPath and CSS selectors.
                </p>
              </div>

              <div className="arch-card">
                <div className="arch-num">STEP 02 // MARKOV DECOYS</div>
                <h3>Context-Aware Honeypot Poisoning</h3>
                <p>
                  Tokenizes via native <code>Intl.Segmenter</code> and injects
                  invisible, frequency-matched decoy tokens (
                  <code>aria-hidden</code>, <code>opacity: 0</code>) so static
                  NLP &amp; LLM harvesters ingest poisoned corpora.
                </p>
              </div>

              <div className="arch-card">
                <div className="arch-num">STEP 03 // ZERO HYDRATION</div>
                <h3>Pure CSS Layout Reassembly</h3>
                <p>
                  Real tokens carry declarative CSS <code>order: X</code> inside
                  an inline-flex stage. Browsers render clean prose instantly
                  while raw HTML dumps remain unreadable.
                </p>
              </div>
            </div>

            <div className="code-panel">
              <div className="code-panel-head">
                <span>Next.js App Router Quickstart</span>
                <span>Strict Server-Only Boundary Enforced</span>
              </div>
              <pre>
                <code>{QUICKSTART_CODE}</code>
              </pre>
            </div>

            <div className="case-callout">
              <strong>Engineered for Real Publishing Workloads:</strong> Designed
              for high-volume serialized fiction and CJK publishing platforms
              (built during the Next.js migration architecture of Penana),
              where anti-scraping must protect thousands of chapters without
              hurting search rankings or mobile reader performance.
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-label">04 // Dual Licensing</div>
              <h2 className="section-title">
                Transparent Commercial Licensing
              </h2>
              <p className="section-desc">
                <code>scipio-sdk</code> is dual-licensed under{" "}
                <strong>GNU GPL-3.0</strong> for open-source projects and a{" "}
                <strong>Commercial License</strong> for proprietary websites,
                paywalled publishers, and commercial platforms.
              </p>
            </div>

            <div className="pricing-grid">
              {/* OSS */}
              <div className="price-card">
                <div>
                  <div className="price-tier">Open Source</div>
                  <div className="price-amount">
                    $0 <span>/ forever</span>
                  </div>
                  <p className="price-sub">
                    GNU GPL-3.0 License for open-source &amp; personal sites.
                  </p>
                  <ul className="price-list">
                    <li>Full core RSC obfuscation engine</li>
                    <li>30s HMAC seed rotation</li>
                    <li>CJK &amp; Emoji Intl.Segmenter support</li>
                    <li>Requires GPL-3.0 compliance</li>
                  </ul>
                </div>
                <a
                  href="https://github.com/JeremyYau/scipio-sdk"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  View on GitHub
                </a>
              </div>

              {/* PRO */}
              <div className="price-card featured">
                <div>
                  <div className="price-tier">Commercial Pro · Most Popular</div>
                  <div className="price-amount">
                    $99 <span>/ mo</span>
                  </div>
                  <p className="price-sub">
                    Or $990/year (2 months free). Ideal for indie paywalls &amp;
                    newsletters.
                  </p>
                  <ul className="price-list">
                    <li>Closed-source Commercial License (GPL waiver)</li>
                    <li>1 production domain + staging</li>
                    <li>Formal license certificate for compliance</li>
                    <li>Direct email support from author</li>
                  </ul>
                </div>
                <a
                  href={STRIPE_PRO_URL}
                  className="btn btn-primary"
                  target={STRIPE_PRO_URL.startsWith("http") ? "_blank" : undefined}
                  rel={STRIPE_PRO_URL.startsWith("http") ? "noreferrer" : undefined}
                >
                  Get Pro License
                </a>
              </div>

              {/* BUSINESS */}
              <div className="price-card">
                <div>
                  <div className="price-tier">Business / Publisher</div>
                  <div className="price-amount">
                    $399 <span>/ mo</span>
                  </div>
                  <p className="price-sub">
                    Or $3,990/year. Built for media, fiction &amp; research
                    platforms.
                  </p>
                  <ul className="price-list">
                    <li>Up to 5 production domains</li>
                    <li>Cloudflare Worker / Edge turnkey template</li>
                    <li>Custom Markov decoy &amp; poisoning tuning</li>
                    <li>Priority architecture &amp; integration support</li>
                  </ul>
                </div>
                <a
                  href={STRIPE_BUSINESS_URL}
                  className="btn btn-secondary"
                  target={
                    STRIPE_BUSINESS_URL.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    STRIPE_BUSINESS_URL.startsWith("http")
                      ? "noreferrer"
                      : undefined
                  }
                >
                  Get Business License
                </a>
              </div>

              {/* ENTERPRISE */}
              <div className="price-card">
                <div>
                  <div className="price-tier">Enterprise</div>
                  <div className="price-amount">
                    Custom <span>/ yr</span>
                  </div>
                  <p className="price-sub">
                    For publishing groups, financial terminals &amp; high-scale
                    platforms.
                  </p>
                  <ul className="price-list">
                    <li>Unlimited domains &amp; multi-region deployment</li>
                    <li>Dedicated SLA &amp; security review packets</li>
                    <li>Custom threat-model &amp; anti-bot consulting</li>
                    <li>Invoice / wire transfer billing</li>
                  </ul>
                </div>
                <a href={ENTERPRISE_MAILTO} className="btn btn-secondary">
                  Contact Jeremy
                </a>
              </div>
            </div>

            <p className="price-note">
              Questions about GPL-3.0 commercial waivers, invoices, or custom
              integrations? Email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                style={{ color: "var(--accent)", textDecoration: "underline" }}
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </section>

        {/* SUITE TEASER */}
        <section className="section" style={{ paddingTop: "2.5rem", paddingBottom: "3.5rem" }}>
          <div className="container">
            <div className="suite-banner">
              <div>
                <div className="section-label" style={{ marginBottom: "0.25rem" }}>
                  Also in the Sovereign Security Suite
                </div>
                <h3 style={{ margin: "0 0 0.35rem", fontSize: "1.18rem" }}>
                  Agent-OTP: Zero-Trust One-Time Capability Leases for AI Agents &amp; MCP
                </h3>
                <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "0.9rem" }}>
                  Replace static API keys with short-lived, offline-attenuable
                  cryptographic leases (<code>aotp1.</code>) verified at the
                  Gatekeeper boundary.
                </p>
              </div>
              <a
                href="https://github.com/JeremyYau/agent-otp"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                Explore Agent-OTP →
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            © {new Date().getFullYear()} Jeremy Yau · Project SCIPIO Protocol.
          </div>
          <div className="footer-links">
            <a
              href="https://github.com/JeremyYau/scipio-sdk"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.npmjs.com/package/scipio-sdk"
              target="_blank"
              rel="noreferrer"
            >
              npm
            </a>
            <a
              href="https://zenodo.org/records/24890511"
              target="_blank"
              rel="noreferrer"
            >
              Zenodo Whitepaper
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
