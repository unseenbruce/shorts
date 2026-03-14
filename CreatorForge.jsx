import { useState, useEffect, useRef } from "react";

// ── Palette & theme ──────────────────────────────────────────────────────────
const theme = {
  bg: "#080b14",
  surface: "#0d1120",
  card: "#111827",
  border: "#1e2a3a",
  accent: "#00f5c4",
  accentDim: "#00c49a",
  purple: "#7c3aed",
  pink: "#ec4899",
  gold: "#f59e0b",
  text: "#e2e8f0",
  muted: "#64748b",
  danger: "#ef4444",
};

// ── Mock data ─────────────────────────────────────────────────────────────────
const MOCK_USERS = [
  { id: 1, name: "Alex Rivera", email: "alex@example.com", plan: "Pro", clips: 47, joined: "2025-11-03", status: "active", avatar: "AR" },
  { id: 2, name: "Sofia Chen", email: "sofia@example.com", plan: "Free", clips: 8, joined: "2025-12-18", status: "active", avatar: "SC" },
  { id: 3, name: "Marcus Webb", email: "marcus@example.com", plan: "Enterprise", clips: 312, joined: "2025-09-01", status: "active", avatar: "MW" },
  { id: 4, name: "Priya Nair", email: "priya@example.com", plan: "Free", clips: 3, joined: "2026-01-09", status: "banned", avatar: "PN" },
  { id: 5, name: "Jordan Kim", email: "jordan@example.com", plan: "Pro", clips: 89, joined: "2025-10-22", status: "active", avatar: "JK" },
];

const MOCK_CLIPS = [
  { id: 1, title: "🔥 Top Moment #1 — Hook Drop", duration: "0:32", score: 97, platform: ["TikTok","Shorts"], thumb: "🎬", status: "ready", hashtags: ["#viral","#motivation","#mindset"] },
  { id: 2, title: "💡 Key Insight — Value Bomb", duration: "0:48", score: 91, platform: ["Reels","Shorts"], thumb: "💡", status: "ready", hashtags: ["#tips","#growth","#success"] },
  { id: 3, title: "😂 Funny Reaction Clip", duration: "0:19", score: 88, platform: ["TikTok","Reels"], thumb: "😂", status: "ready", hashtags: ["#funny","#reaction","#lol"] },
  { id: 4, title: "🚀 Big Reveal Moment", duration: "0:55", score: 84, platform: ["Shorts","TikTok"], thumb: "🚀", status: "ready", hashtags: ["#reveal","#shocking","#wow"] },
  { id: 5, title: "🎯 CTA Punch — Call to Action", duration: "0:26", score: 79, platform: ["Reels"], thumb: "🎯", status: "ready", hashtags: ["#cta","#subscribe","#follow"] },
];

const MOCK_HISTORY = [
  { id: "h1", title: "How I Made $10k in 30 Days", url: "youtube.com/watch?v=abc123", clips: 7, date: "2026-03-10", status: "done" },
  { id: "h2", title: "Ultimate Productivity Hack Guide", url: "youtube.com/watch?v=def456", clips: 5, date: "2026-03-08", status: "done" },
  { id: "h3", title: "My Morning Routine Changed My Life", url: "youtube.com/watch?v=ghi789", clips: 9, date: "2026-03-06", status: "done" },
];

const PLANS = [
  { name: "Free", price: 0, clips: 3, storage: "1GB", watermark: true, color: theme.muted },
  { name: "Pro", price: 29, clips: 50, storage: "50GB", watermark: false, color: theme.accent },
  { name: "Enterprise", price: 99, clips: -1, storage: "500GB", watermark: false, color: theme.gold },
];

// ── Utility styles ────────────────────────────────────────────────────────────
const css = {
  flex: { display: "flex" },
  flexCol: { display: "flex", flexDirection: "column" },
  center: { display: "flex", alignItems: "center", justifyContent: "center" },
  between: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  card: {
    background: theme.card,
    border: `1px solid ${theme.border}`,
    borderRadius: 16,
    padding: 24,
  },
  btn: (color = theme.accent) => ({
    background: `linear-gradient(135deg, ${color}, ${color}cc)`,
    color: color === theme.accent ? "#000" : "#fff",
    border: "none",
    borderRadius: 10,
    padding: "10px 20px",
    fontWeight: 700,
    cursor: "pointer",
    fontSize: 14,
    transition: "all 0.2s",
    fontFamily: "inherit",
  }),
  btnGhost: {
    background: "transparent",
    color: theme.text,
    border: `1px solid ${theme.border}`,
    borderRadius: 10,
    padding: "10px 20px",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: 14,
    transition: "all 0.2s",
    fontFamily: "inherit",
  },
  input: {
    background: "#0a0f1c",
    border: `1px solid ${theme.border}`,
    borderRadius: 10,
    padding: "12px 16px",
    color: theme.text,
    fontSize: 14,
    fontFamily: "inherit",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  },
  badge: (color) => ({
    background: `${color}22`,
    color,
    borderRadius: 6,
    padding: "3px 8px",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 0.5,
  }),
  label: {
    fontSize: 12,
    color: theme.muted,
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 6,
    display: "block",
  },
};

// ── Global styles (injected once) ─────────────────────────────────────────────
function GlobalStyles() {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { background: ${theme.bg}; color: ${theme.text}; font-family: 'DM Sans', sans-serif; }
      ::-webkit-scrollbar { width: 6px; }
      ::-webkit-scrollbar-track { background: ${theme.bg}; }
      ::-webkit-scrollbar-thumb { background: ${theme.border}; border-radius: 3px; }
      @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
      @keyframes pulse-ring { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(1.6);opacity:0} }
      @keyframes spin { to{transform:rotate(360deg)} }
      @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
      @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
      @keyframes gradFlow { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
      @keyframes typewriter { from{width:0} to{width:100%} }
      @keyframes blink { 50%{opacity:0} }
      @keyframes scanline { 0%{top:-10%} 100%{top:110%} }
      .fadeUp { animation: fadeUp 0.5s ease forwards; }
      .hover-lift:hover { transform: translateY(-3px); box-shadow: 0 12px 40px rgba(0,245,196,0.15); }
      .hover-glow:hover { box-shadow: 0 0 24px rgba(0,245,196,0.25); }
      .nav-link { color:${theme.muted}; text-decoration:none; font-size:14px; font-weight:500; transition:color 0.2s; padding: 6px 12px; border-radius: 8px; }
      .nav-link:hover { color:${theme.text}; background: rgba(255,255,255,0.05); }
      .nav-link.active { color:${theme.accent}; }
      .tab { background:transparent; border:none; color:${theme.muted}; font-size:13px; font-weight:600; padding:8px 16px; border-radius:8px; cursor:pointer; transition:all 0.2s; font-family:inherit; }
      .tab.active { background:rgba(0,245,196,0.12); color:${theme.accent}; }
      .shimmer { background: linear-gradient(90deg, ${theme.card} 25%, #1a2235 50%, ${theme.card} 75%); background-size:200% 100%; animation: shimmer 1.8s infinite; border-radius:8px; }
      input::placeholder { color: ${theme.muted}; }
      select option { background: ${theme.card}; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);
  return null;
}

// ── Animated gradient orb background ─────────────────────────────────────────
function OrbBg({ style }) {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0, ...style }}>
      <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,245,196,0.08) 0%, transparent 70%)", top: -200, left: -100, animation: "float 8s ease-in-out infinite" }} />
      <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)", bottom: -150, right: -100, animation: "float 10s ease-in-out infinite reverse" }} />
      <div style={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(236,72,153,0.05) 0%, transparent 70%)", top: "40%", left: "50%", animation: "float 6s ease-in-out infinite 2s" }} />
    </div>
  );
}

// ── Stat card ─────────────────────────────────────────────────────────────────
function StatCard({ label, value, icon, color = theme.accent, delta }) {
  return (
    <div className="hover-lift" style={{ ...css.card, cursor: "default", transition: "all 0.25s", flex: 1, minWidth: 160 }}>
      <div style={{ ...css.between, marginBottom: 12 }}>
        <span style={{ fontSize: 22 }}>{icon}</span>
        {delta && <span style={css.badge(delta > 0 ? theme.accent : theme.danger)}>{delta > 0 ? "+" : ""}{delta}%</span>}
      </div>
      <div style={{ fontFamily: "Syne", fontSize: 28, fontWeight: 800, color }}>{value}</div>
      <div style={{ fontSize: 13, color: theme.muted, marginTop: 4 }}>{label}</div>
    </div>
  );
}

// ── Progress bar ──────────────────────────────────────────────────────────────
function ProgressBar({ pct, color = theme.accent, label, animated }) {
  return (
    <div style={{ width: "100%" }}>
      {label && <div style={{ ...css.between, marginBottom: 6 }}>
        <span style={{ fontSize: 13, color: theme.muted }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color }}>{pct}%</span>
      </div>}
      <div style={{ background: theme.border, borderRadius: 999, height: 8, overflow: "hidden" }}>
        <div style={{
          width: `${pct}%`, height: "100%", borderRadius: 999,
          background: `linear-gradient(90deg, ${color}, ${color}88)`,
          transition: animated ? "width 0.4s ease" : "none",
          boxShadow: `0 0 12px ${color}66`,
        }} />
      </div>
    </div>
  );
}

// ── Score ring ────────────────────────────────────────────────────────────────
function ScoreRing({ score, size = 56 }) {
  const r = (size / 2) - 6;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  const color = score >= 90 ? theme.accent : score >= 75 ? theme.gold : theme.pink;
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={theme.border} strokeWidth={5} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={5}
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", inset: 0, ...css.center, fontFamily: "Syne", fontWeight: 800, fontSize: size * 0.22, color }}>{score}</div>
    </div>
  );
}

// ── Processing animation ──────────────────────────────────────────────────────
function ProcessingView({ step, pct, onDone }) {
  const steps = [
    { label: "Downloading video", icon: "⬇️" },
    { label: "Extracting audio & transcript", icon: "🎙️" },
    { label: "AI analyzing viral moments", icon: "🧠" },
    { label: "Cutting best clips", icon: "✂️" },
    { label: "Converting to 9:16 vertical", icon: "📐" },
    { label: "Generating synced subtitles", icon: "💬" },
    { label: "Adding zoom & jump cuts", icon: "🎬" },
    { label: "Removing silence", icon: "🔇" },
    { label: "Rendering final clips", icon: "✨" },
  ];
  return (
    <div style={{ padding: "32px 0" }}>
      <div style={{ ...css.center, marginBottom: 32, flexDirection: "column", gap: 16 }}>
        <div style={{ position: "relative", width: 100, height: 100 }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `3px solid ${theme.accent}33`, animation: "pulse-ring 1.5s infinite" }} />
          <div style={{ position: "absolute", inset: 8, borderRadius: "50%", border: `3px solid ${theme.accent}`, borderTopColor: "transparent", animation: "spin 1s linear infinite" }} />
          <div style={{ position: "absolute", inset: 0, ...css.center, fontSize: 32 }}>
            {steps[Math.min(step, steps.length - 1)].icon}
          </div>
        </div>
        <div style={{ fontFamily: "Syne", fontSize: 20, fontWeight: 700, color: theme.accent }}>
          Processing Your Video…
        </div>
        <div style={{ fontSize: 14, color: theme.muted }}>
          {steps[Math.min(step, steps.length - 1)].label}
        </div>
      </div>

      <ProgressBar pct={pct} animated label="Overall Progress" />

      <div style={{ marginTop: 24, display: "grid", gap: 8 }}>
        {steps.map((s, i) => (
          <div key={i} style={{ ...css.flex, alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 8, background: i < step ? "rgba(0,245,196,0.06)" : i === step ? "rgba(0,245,196,0.1)" : "transparent", border: `1px solid ${i <= step ? theme.accent + "44" : "transparent"}`, transition: "all 0.3s" }}>
            <span style={{ fontSize: 16 }}>{s.icon}</span>
            <span style={{ fontSize: 13, color: i < step ? theme.accent : i === step ? theme.text : theme.muted, flex: 1 }}>{s.label}</span>
            {i < step && <span style={{ color: theme.accent, fontSize: 16 }}>✓</span>}
            {i === step && <div style={{ width: 14, height: 14, borderRadius: "50%", border: `2px solid ${theme.accent}`, borderTopColor: "transparent", animation: "spin 0.8s linear infinite" }} />}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Clip card ─────────────────────────────────────────────────────────────────
function ClipCard({ clip, index }) {
  const [downloading, setDownloading] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const colors = [theme.accent, theme.purple, theme.pink, theme.gold, "#3b82f6"];
  const color = colors[index % colors.length];

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => setDownloading(false), 2000);
  };

  return (
    <div className="hover-lift" style={{ ...css.card, transition: "all 0.25s", animation: `fadeUp 0.4s ease ${index * 0.1}s both` }}>
      <div style={{ ...css.flex, gap: 16, marginBottom: 16 }}>
        {/* Thumbnail mock */}
        <div style={{ width: 60, height: 96, borderRadius: 10, background: `linear-gradient(160deg, ${color}33, ${color}11)`, border: `1px solid ${color}44`, ...css.center, flexShrink: 0, fontSize: 28, flexDirection: "column", gap: 4, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: `repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(255,255,255,0.02) 4px, rgba(255,255,255,0.02) 5px)` }} />
          {clip.thumb}
          <div style={{ fontSize: 9, fontWeight: 700, color, letterSpacing: 0.5, position: "relative", zIndex: 1 }}>9:16</div>
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 14, marginBottom: 6, lineHeight: 1.3 }}>{clip.title}</div>
          <div style={{ ...css.flex, gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
            {clip.platform.map(p => <span key={p} style={css.badge(color)}>{p}</span>)}
            <span style={css.badge(theme.muted)}>⏱ {clip.duration}</span>
          </div>
          <div style={{ ...css.flex, gap: 6, flexWrap: "wrap" }}>
            {clip.hashtags.map(h => <span key={h} style={{ fontSize: 11, color: theme.muted }}>{h}</span>)}
          </div>
        </div>

        <ScoreRing score={clip.score} />
      </div>

      <div style={{ ...css.flex, gap: 8 }}>
        <button onClick={() => setShowDetails(!showDetails)} style={{ ...css.btnGhost, flex: 1, fontSize: 12 }}>
          {showDetails ? "Hide Details" : "Preview"}
        </button>
        <button onClick={handleDownload} style={{ ...css.btn(color), flex: 1, fontSize: 12, opacity: downloading ? 0.7 : 1 }}>
          {downloading ? "⬇️ Preparing…" : "⬇️ Download"}
        </button>
      </div>

      {showDetails && (
        <div style={{ marginTop: 16, padding: 16, background: theme.surface, borderRadius: 10, border: `1px solid ${theme.border}`, animation: "fadeUp 0.2s ease" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[["Format", "1080×1920 MP4"], ["FPS", "30fps"], ["Subtitles", "✅ Synced"], ["Emojis", "✅ Auto"], ["Face Crop", "✅ Smart"], ["Jump Cuts", "✅ Applied"], ["Silence Removed", "✅"], ["Music", "🎵 Optional"]].map(([k, v]) => (
              <div key={k} style={{ fontSize: 12 }}>
                <span style={{ color: theme.muted }}>{k}: </span>
                <span style={{ color: theme.text }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── LANDING PAGE ──────────────────────────────────────────────────────────────
function LandingPage({ onNavigate }) {
  const [url, setUrl] = useState("");
  const words = ["Viral Shorts", "TikToks", "Reels", "Banger Clips"];
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setWordIdx(i => (i + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, []);

  const features = [
    { icon: "🧠", title: "AI Viral Detection", desc: "GPT-powered analysis detects the most engaging, shareable moments from any video." },
    { icon: "✂️", title: "Auto Smart Cuts", desc: "Removes silence, boring parts, and creates tight jump cuts automatically." },
    { icon: "📐", title: "9:16 Conversion", desc: "AI face-tracking crops your video perfectly for any vertical platform." },
    { icon: "💬", title: "Synced Captions", desc: "Word-by-word animated subtitles with auto emoji highlights and keyword pop." },
    { icon: "🎵", title: "Background Music", desc: "Choose from 500+ royalty-free tracks that match your video's energy level." },
    { icon: "⚡", title: "Batch Processing", desc: "Upload multiple videos at once and get dozens of shorts in minutes." },
  ];

  const platforms = ["YouTube Shorts", "TikTok", "Instagram Reels"];

  return (
    <div style={{ minHeight: "100vh", position: "relative", overflow: "hidden" }}>
      <OrbBg />

      {/* Grid lines */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: `linear-gradient(${theme.border}44 1px, transparent 1px), linear-gradient(90deg, ${theme.border}44 1px, transparent 1px)`, backgroundSize: "60px 60px", opacity: 0.3, pointerEvents: "none", zIndex: 0 }} />

      {/* Nav */}
      <nav style={{ position: "relative", zIndex: 10, padding: "0 40px", height: 64, ...css.between, borderBottom: `1px solid ${theme.border}33`, backdropFilter: "blur(12px)" }}>
        <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 20, display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: `linear-gradient(135deg, ${theme.accent}, ${theme.purple})`, ...css.center, fontSize: 14 }}>▶</div>
          <span>Creator<span style={{ color: theme.accent }}>Forge</span></span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <a href="#" className="nav-link">Features</a>
          <a href="#" className="nav-link">Pricing</a>
          <a href="#" className="nav-link">Blog</a>
          <button onClick={() => onNavigate("login")} style={{ ...css.btnGhost, fontSize: 13, padding: "7px 16px" }}>Log In</button>
          <button onClick={() => onNavigate("signup")} style={{ ...css.btn(), fontSize: 13, padding: "7px 16px" }}>Start Free</button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ position: "relative", zIndex: 1, padding: "80px 40px 60px", maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(0,245,196,0.08)", border: `1px solid ${theme.accent}44`, borderRadius: 999, padding: "6px 16px", marginBottom: 32, fontSize: 13, color: theme.accent }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: theme.accent, display: "inline-block", animation: "pulse-ring 1.5s infinite" }} />
          Now with GPT-4o Viral Moment Detection
        </div>

        <h1 style={{ fontFamily: "Syne", fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 800, lineHeight: 1.05, marginBottom: 16 }}>
          Turn Long Videos Into<br />
          <span style={{ background: `linear-gradient(90deg, ${theme.accent}, ${theme.purple}, ${theme.pink})`, backgroundSize: "200%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "gradFlow 3s ease infinite", display: "inline-block" }}>
            {words[wordIdx]}
          </span>
        </h1>

        <p style={{ fontSize: 18, color: theme.muted, maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.7 }}>
          Paste a YouTube link. Our AI finds the best moments, adds captions, crops to vertical, removes silence, and exports clips ready to go viral — in minutes.
        </p>

        <div style={{ display: "flex", gap: 12, maxWidth: 560, margin: "0 auto 24px", flexDirection: "column" }}>
          <div style={{ display: "flex", gap: 0, background: "#0a0f1c", border: `1px solid ${theme.border}`, borderRadius: 12, overflow: "hidden", boxShadow: `0 0 40px rgba(0,245,196,0.08)` }}>
            <input value={url} onChange={e => setUrl(e.target.value)} placeholder="🔗  Paste YouTube URL here..." style={{ ...css.input, border: "none", borderRadius: 0, background: "transparent", flex: 1, padding: "14px 18px", fontSize: 15 }} />
            <button onClick={() => onNavigate("dashboard")} style={{ ...css.btn(), borderRadius: 0, padding: "14px 28px", fontSize: 14, flexShrink: 0 }}>
              Generate Shorts ✨
            </button>
          </div>
          <div style={{ fontSize: 12, color: theme.muted }}>No credit card required · 3 free clips/month</div>
        </div>

        <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
          {platforms.map(p => <span key={p} style={{ ...css.badge(theme.muted), fontSize: 12, padding: "5px 12px" }}>✓ {p}</span>)}
        </div>
      </div>

      {/* Demo preview mockup */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto 80px", padding: "0 40px" }}>
        <div style={{ background: theme.card, border: `1px solid ${theme.border}`, borderRadius: 20, padding: 24, boxShadow: `0 40px 80px rgba(0,0,0,0.5), 0 0 80px rgba(0,245,196,0.04)` }}>
          <div style={{ borderBottom: `1px solid ${theme.border}`, paddingBottom: 12, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
            {["#ef4444","#f59e0b","#22c55e"].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />)}
            <span style={{ fontSize: 12, color: theme.muted, marginLeft: 8 }}>creatforge.ai — Dashboard</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12 }}>
            {MOCK_CLIPS.map((c, i) => (
              <div key={c.id} style={{ background: theme.surface, borderRadius: 12, overflow: "hidden", border: `1px solid ${theme.border}` }}>
                <div style={{ height: 100, background: `linear-gradient(160deg, ${[theme.accent,theme.purple,theme.pink,theme.gold,"#3b82f6"][i]}22, transparent)`, ...css.center, fontSize: 28 }}>{c.thumb}</div>
                <div style={{ padding: 8 }}>
                  <div style={{ fontSize: 10, color: theme.muted, lineHeight: 1.3, marginBottom: 6 }}>{c.title.slice(0,28)}…</div>
                  <div style={{ ...css.between }}>
                    <span style={{ fontSize: 10, color: theme.muted }}>{c.duration}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: theme.accent }}>{c.score}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto 80px", padding: "0 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontFamily: "Syne", fontSize: 40, fontWeight: 800, marginBottom: 12 }}>Everything you need to go <span style={{ color: theme.accent }}>viral</span></h2>
          <p style={{ color: theme.muted, fontSize: 16 }}>One tool. Infinite short-form content.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {features.map((f, i) => (
            <div key={i} className="hover-lift" style={{ ...css.card, transition: "all 0.25s" }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{f.title}</div>
              <div style={{ fontSize: 14, color: theme.muted, lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto 80px", padding: "0 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontFamily: "Syne", fontSize: 40, fontWeight: 800, marginBottom: 12 }}>Simple <span style={{ color: theme.accent }}>Pricing</span></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {PLANS.map((p, i) => (
            <div key={i} className="hover-lift" style={{ ...css.card, transition: "all 0.25s", border: p.name === "Pro" ? `1px solid ${theme.accent}66` : `1px solid ${theme.border}`, position: "relative", overflow: "hidden" }}>
              {p.name === "Pro" && <div style={{ position: "absolute", top: 16, right: -20, background: theme.accent, color: "#000", fontSize: 10, fontWeight: 800, padding: "4px 28px", transform: "rotate(35deg)" }}>POPULAR</div>}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 18, marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontFamily: "Syne", fontSize: 36, fontWeight: 800, color: p.color }}>${p.price}<span style={{ fontSize: 14, color: theme.muted, fontFamily: "DM Sans" }}>/mo</span></div>
              </div>
              {[`${p.clips === -1 ? "Unlimited" : p.clips} clips/month`, `${p.storage} storage`, p.watermark ? "Watermark" : "No watermark", "All platforms", p.name !== "Free" ? "Priority support" : "Community support"].map((f, j) => (
                <div key={j} style={{ ...css.flex, alignItems: "center", gap: 8, marginBottom: 8, fontSize: 13 }}>
                  <span style={{ color: p.color }}>✓</span> {f}
                </div>
              ))}
              <button onClick={() => onNavigate("signup")} style={{ ...css.btn(p.color), width: "100%", marginTop: 20 }}>
                {p.name === "Free" ? "Start Free" : `Get ${p.name}`}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{ borderTop: `1px solid ${theme.border}`, padding: "32px 40px", textAlign: "center", color: theme.muted, fontSize: 13, position: "relative", zIndex: 1 }}>
        © 2026 CreatorForge AI · <a href="#" style={{ color: theme.muted }}>Privacy</a> · <a href="#" style={{ color: theme.muted }}>Terms</a>
      </footer>
    </div>
  );
}

// ── AUTH ───────────────────────────────────────────────────────────────────────
function AuthPage({ mode, onNavigate, onLogin }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const isLogin = mode === "login";

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      onLogin(form.email.includes("admin") ? "admin" : "user");
      setLoading(false);
    }, 1200);
  };

  return (
    <div style={{ minHeight: "100vh", ...css.center, position: "relative", overflow: "hidden" }}>
      <OrbBg />
      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 420, padding: 24 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 24, marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${theme.accent}, ${theme.purple})`, ...css.center, fontSize: 16 }}>▶</div>
            Creator<span style={{ color: theme.accent }}>Forge</span>
          </div>
          <h2 style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 800, marginBottom: 6 }}>{isLogin ? "Welcome back" : "Create account"}</h2>
          <p style={{ color: theme.muted, fontSize: 14 }}>{isLogin ? "Sign in to your account" : "Start creating viral content today"}</p>
        </div>

        <div style={{ ...css.card, boxShadow: "0 24px 64px rgba(0,0,0,0.4)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {!isLogin && (
              <div>
                <label style={css.label}>Full Name</label>
                <input style={css.input} placeholder="Your name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              </div>
            )}
            <div>
              <label style={css.label}>Email</label>
              <input style={css.input} type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
            <div>
              <label style={css.label}>Password</label>
              <input style={css.input} type="password" placeholder="••••••••" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
            </div>
            <button onClick={handleSubmit} style={{ ...css.btn(), padding: "13px", fontSize: 15, marginTop: 4, opacity: loading ? 0.7 : 1 }}>
              {loading ? "⏳ Processing…" : isLogin ? "Sign In →" : "Create Account →"}
            </button>
          </div>

          <div style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: theme.muted }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span onClick={() => onNavigate(isLogin ? "signup" : "login")} style={{ color: theme.accent, cursor: "pointer", fontWeight: 600 }}>
              {isLogin ? "Sign up" : "Sign in"}
            </span>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: theme.muted }}>
          <span onClick={() => onNavigate("landing")} style={{ cursor: "pointer", textDecoration: "underline" }}>← Back to home</span>
          &nbsp;·&nbsp;
          <span style={{ fontStyle: "italic" }}>Hint: use "admin@" email for admin panel</span>
        </div>
      </div>
    </div>
  );
}

// ── DASHBOARD ─────────────────────────────────────────────────────────────────
function Dashboard({ onNavigate }) {
  const [url, setUrl] = useState("");
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState(0);
  const [pct, setPct] = useState(0);
  const [clips, setClips] = useState(null);
  const [activeTab, setActiveTab] = useState("generate");
  const [darkMode, setDarkMode] = useState(true);
  const [selectedPlatform, setSelectedPlatform] = useState("all");

  const startProcessing = () => {
    if (!url.trim()) { setUrl("https://youtube.com/watch?v=demo"); return; }
    setProcessing(true);
    setClips(null);
    setStep(0);
    setPct(0);

    let s = 0, p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 4 + 1.5;
      if (p >= 100) p = 100;
      setPct(Math.round(p));
      s = Math.floor((p / 100) * 8);
      setStep(s);
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => { setProcessing(false); setClips(MOCK_CLIPS); }, 600);
      }
    }, 300);
  };

  const stats = [
    { label: "Clips Generated", value: "23", icon: "✂️", delta: 12 },
    { label: "Videos Processed", value: "5", icon: "📹", delta: 40 },
    { label: "Downloads", value: "18", icon: "⬇️", delta: 8 },
    { label: "Avg Viral Score", value: "87", icon: "🔥", delta: 5 },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: theme.surface, borderRight: `1px solid ${theme.border}`, display: "flex", flexDirection: "column", padding: "20px 12px", flexShrink: 0 }}>
        <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 17, marginBottom: 32, padding: "0 8px", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 26, height: 26, borderRadius: 7, background: `linear-gradient(135deg, ${theme.accent}, ${theme.purple})`, ...css.center, fontSize: 13 }}>▶</div>
          Creator<span style={{ color: theme.accent }}>Forge</span>
        </div>
        {[
          { id: "generate", icon: "✨", label: "Generate" },
          { id: "history", icon: "📂", label: "History" },
          { id: "stats", icon: "📊", label: "Analytics" },
          { id: "settings", icon: "⚙️", label: "Settings" },
        ].map(item => (
          <button key={item.id} onClick={() => setActiveTab(item.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: 500, marginBottom: 4, background: activeTab === item.id ? `rgba(0,245,196,0.1)` : "transparent", color: activeTab === item.id ? theme.accent : theme.muted, transition: "all 0.2s", textAlign: "left" }}>
            <span>{item.icon}</span> {item.label}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ padding: 12, background: `rgba(0,245,196,0.06)`, borderRadius: 12, border: `1px solid ${theme.accent}33`, marginBottom: 12 }}>
          <div style={{ fontSize: 11, color: theme.accent, fontWeight: 700, marginBottom: 6 }}>FREE PLAN</div>
          <ProgressBar pct={67} color={theme.accent} />
          <div style={{ fontSize: 11, color: theme.muted, marginTop: 6 }}>2 / 3 clips used</div>
          <button style={{ ...css.btn(), width: "100%", marginTop: 10, fontSize: 11, padding: "7px" }}>⚡ Upgrade</button>
        </div>
        <button onClick={() => onNavigate("landing")} style={{ ...css.btnGhost, fontSize: 12, width: "100%" }}>← Sign Out</button>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflow: "auto", background: theme.bg }}>
        <div style={{ padding: "28px 32px", maxWidth: 1000, margin: "0 auto" }}>

          {/* Top bar */}
          <div style={{ ...css.between, marginBottom: 28 }}>
            <div>
              <h1 style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 800, marginBottom: 4 }}>
                {activeTab === "generate" && "✨ Generate Shorts"}
                {activeTab === "history" && "📂 Clip History"}
                {activeTab === "stats" && "📊 Analytics"}
                {activeTab === "settings" && "⚙️ Settings"}
              </h1>
              <p style={{ fontSize: 13, color: theme.muted }}>CreatorForge AI · Free Plan</p>
            </div>
            <div style={{ ...css.flex, gap: 10 }}>
              <button onClick={() => setDarkMode(!darkMode)} style={{ ...css.btnGhost, padding: "8px 12px", fontSize: 16 }}>
                {darkMode ? "☀️" : "🌙"}
              </button>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${theme.accent}, ${theme.purple})`, ...css.center, fontFamily: "Syne", fontWeight: 700, fontSize: 14, color: "#000" }}>U</div>
            </div>
          </div>

          {/* Generate Tab */}
          {activeTab === "generate" && (
            <>
              {/* Stats */}
              <div style={{ display: "flex", gap: 16, marginBottom: 28, flexWrap: "wrap" }}>
                {stats.map((s, i) => <StatCard key={i} {...s} />)}
              </div>

              {/* Input card */}
              <div style={{ ...css.card, marginBottom: 24 }}>
                <label style={css.label}>YouTube Video URL</label>
                <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                  <input value={url} onChange={e => setUrl(e.target.value)} style={{ ...css.input, flex: 1, fontSize: 15, padding: "14px 16px" }} placeholder="https://youtube.com/watch?v=..." />
                  <button onClick={startProcessing} disabled={processing} style={{ ...css.btn(), padding: "14px 24px", fontSize: 14, flexShrink: 0, opacity: processing ? 0.6 : 1 }}>
                    {processing ? "⏳ Processing…" : "✨ Generate Shorts"}
                  </button>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
                  {[
                    { label: "Min clip length", type: "select", opts: ["15s","30s","45s","60s"] },
                    { label: "Number of clips", type: "select", opts: ["3","5","7","10"] },
                    { label: "Target platform", type: "select", opts: ["All Platforms","TikTok","YouTube Shorts","Instagram Reels"] },
                  ].map((f, i) => (
                    <div key={i}>
                      <label style={css.label}>{f.label}</label>
                      <select style={{ ...css.input, cursor: "pointer" }}>
                        {f.opts.map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>

              {processing && (
                <div style={{ ...css.card, marginBottom: 24 }}>
                  <ProcessingView step={step} pct={pct} />
                </div>
              )}

              {clips && !processing && (
                <div>
                  <div style={{ ...css.between, marginBottom: 16 }}>
                    <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 18 }}>🎬 Generated {clips.length} Viral Clips</div>
                    <div style={{ display: "flex", gap: 6 }}>
                      {["all","TikTok","Shorts","Reels"].map(p => (
                        <button key={p} className={`tab ${selectedPlatform === p ? "active" : ""}`} onClick={() => setSelectedPlatform(p)}>{p}</button>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
                    {clips.filter(c => selectedPlatform === "all" || c.platform.includes(selectedPlatform)).map((c, i) => (
                      <ClipCard key={c.id} clip={c} index={i} />
                    ))}
                  </div>
                </div>
              )}

              {!processing && !clips && (
                <div style={{ ...css.card, textAlign: "center", padding: 60 }}>
                  <div style={{ fontSize: 64, marginBottom: 16 }}>🎬</div>
                  <div style={{ fontFamily: "Syne", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Ready to create viral content?</div>
                  <div style={{ color: theme.muted, fontSize: 14, maxWidth: 360, margin: "0 auto" }}>Paste a YouTube link above and let our AI find the best moments for short-form content.</div>
                </div>
              )}
            </>
          )}

          {/* History Tab */}
          {activeTab === "history" && (
            <div style={{ ...css.card }}>
              <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 20 }}>Recent Videos</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {MOCK_HISTORY.map((h, i) => (
                  <div key={h.id} className="hover-glow" style={{ ...css.between, padding: "16px", background: theme.surface, borderRadius: 12, border: `1px solid ${theme.border}`, transition: "all 0.2s", animation: `fadeUp 0.3s ease ${i * 0.1}s both` }}>
                    <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                      <div style={{ width: 44, height: 44, borderRadius: 10, background: `rgba(0,245,196,0.1)`, ...css.center, fontSize: 22, flexShrink: 0 }}>📹</div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 3 }}>{h.title}</div>
                        <div style={{ fontSize: 12, color: theme.muted }}>{h.url} · {h.date}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <span style={css.badge(theme.accent)}>{h.clips} clips</span>
                      <span style={css.badge(theme.accent)}>✓ Done</span>
                      <button style={{ ...css.btn(), fontSize: 12, padding: "6px 14px" }}>View</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Stats Tab */}
          {activeTab === "stats" && (
            <div>
              <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
                {stats.map((s, i) => <StatCard key={i} {...s} />)}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div style={css.card}>
                  <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>Platform Distribution</div>
                  {[["TikTok", 45, theme.pink], ["YouTube Shorts", 35, theme.accent], ["Instagram Reels", 20, theme.purple]].map(([p, v, c]) => (
                    <div key={p} style={{ marginBottom: 14 }}><ProgressBar pct={v} color={c} label={p} /></div>
                  ))}
                </div>
                <div style={css.card}>
                  <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>Viral Score Trend</div>
                  {[["Week 1", 72], ["Week 2", 78], ["Week 3", 84], ["Week 4", 87]].map(([w, v]) => (
                    <div key={w} style={{ ...css.between, marginBottom: 12 }}>
                      <span style={{ fontSize: 13, color: theme.muted, width: 60 }}>{w}</span>
                      <div style={{ flex: 1, margin: "0 12px" }}><ProgressBar pct={v} color={theme.gold} /></div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: theme.gold, width: 30, textAlign: "right" }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div style={{ display: "grid", gap: 20 }}>
              {[
                { title: "Profile", fields: [{ label: "Display Name", val: "Creator User" }, { label: "Email", val: "user@example.com" }] },
                { title: "Export Defaults", fields: [{ label: "Resolution", val: "1080×1920" }, { label: "FPS", val: "30" }] },
              ].map((section, i) => (
                <div key={i} style={css.card}>
                  <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>{section.title}</div>
                  <div style={{ display: "grid", gap: 14 }}>
                    {section.fields.map(f => (
                      <div key={f.label}>
                        <label style={css.label}>{f.label}</label>
                        <input defaultValue={f.val} style={css.input} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div style={css.card}>
                <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>Subscription</div>
                <div style={{ ...css.between }}>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>Free Plan</div>
                    <div style={{ color: theme.muted, fontSize: 13 }}>3 clips/month · 1GB storage · Watermark enabled</div>
                  </div>
                  <button style={css.btn()}>Upgrade to Pro ⚡</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── ADMIN PANEL ────────────────────────────────────────────────────────────────
function AdminPanel({ onNavigate }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [users, setUsers] = useState(MOCK_USERS);
  const [watermark, setWatermark] = useState(true);
  const [freeclips, setFreeclips] = useState(3);
  const [confirmBan, setConfirmBan] = useState(null);

  const sideItems = [
    { id: "overview", icon: "📊", label: "Overview" },
    { id: "users", icon: "👥", label: "Users" },
    { id: "videos", icon: "🎬", label: "Videos" },
    { id: "plans", icon: "💳", label: "Plans" },
    { id: "system", icon: "⚙️", label: "System" },
  ];

  const adminStats = [
    { label: "Total Users", value: "1,247", icon: "👥", delta: 18 },
    { label: "Clips Generated", value: "45,302", icon: "✂️", delta: 24 },
    { label: "MRR", value: "$8,420", icon: "💰", delta: 31 },
    { label: "Storage Used", value: "2.4TB", icon: "💾", delta: 9 },
  ];

  const handleBan = (id) => {
    setUsers(u => u.map(user => user.id === id ? { ...user, status: user.status === "banned" ? "active" : "banned" } : user));
    setConfirmBan(null);
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: theme.surface, borderRight: `1px solid ${theme.border}`, display: "flex", flexDirection: "column", padding: "20px 12px", flexShrink: 0 }}>
        <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 16, marginBottom: 8, padding: "0 8px" }}>
          <span style={{ color: theme.danger }}>⚡</span> Admin Panel
        </div>
        <div style={{ fontSize: 11, color: theme.muted, padding: "0 8px", marginBottom: 24 }}>CreatorForge AI</div>
        {sideItems.map(item => (
          <button key={item.id} onClick={() => setActiveTab(item.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 500, marginBottom: 4, background: activeTab === item.id ? `rgba(239,68,68,0.1)` : "transparent", color: activeTab === item.id ? theme.danger : theme.muted, transition: "all 0.2s", textAlign: "left" }}>
            <span>{item.icon}</span> {item.label}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <button onClick={() => onNavigate("landing")} style={{ ...css.btnGhost, fontSize: 12, width: "100%" }}>← Exit Admin</button>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflow: "auto", background: theme.bg }}>
        <div style={{ padding: "28px 32px", maxWidth: 1100, margin: "0 auto" }}>

          <div style={{ ...css.between, marginBottom: 28 }}>
            <div>
              <h1 style={{ fontFamily: "Syne", fontSize: 24, fontWeight: 800, marginBottom: 4 }}>
                {sideItems.find(s => s.id === activeTab)?.icon} {sideItems.find(s => s.id === activeTab)?.label}
              </h1>
              <p style={{ fontSize: 13, color: theme.muted }}>Admin · Full Access</p>
            </div>
            <span style={css.badge(theme.danger)}>ADMIN</span>
          </div>

          {/* Overview */}
          {activeTab === "overview" && (
            <>
              <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
                {adminStats.map((s, i) => <StatCard key={i} {...s} />)}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div style={css.card}>
                  <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>Plan Distribution</div>
                  {[["Free", 68, theme.muted], ["Pro", 25, theme.accent], ["Enterprise", 7, theme.gold]].map(([p, v, c]) => (
                    <div key={p} style={{ marginBottom: 14 }}><ProgressBar pct={v} color={c} label={`${p} (${v}%)`} /></div>
                  ))}
                </div>
                <div style={css.card}>
                  <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>System Health</div>
                  {[["CPU", 34, theme.accent], ["Memory", 61, theme.gold], ["Storage", 48, theme.purple], ["API Calls", 72, theme.pink]].map(([n, v, c]) => (
                    <div key={n} style={{ marginBottom: 14 }}><ProgressBar pct={v} color={c} label={n} /></div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Users */}
          {activeTab === "users" && (
            <div style={css.card}>
              <div style={{ ...css.between, marginBottom: 20 }}>
                <div style={{ fontFamily: "Syne", fontWeight: 700 }}>All Users ({users.length})</div>
                <input placeholder="🔍  Search users..." style={{ ...css.input, width: 220 }} />
              </div>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${theme.border}` }}>
                      {["User", "Plan", "Clips", "Joined", "Status", "Actions"].map(h => (
                        <th key={h} style={{ textAlign: "left", padding: "10px 12px", fontSize: 11, color: theme.muted, fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u, i) => (
                      <tr key={u.id} style={{ borderBottom: `1px solid ${theme.border}33`, transition: "background 0.15s" }}>
                        <td style={{ padding: "12px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 32, height: 32, borderRadius: "50%", background: `linear-gradient(135deg, ${theme.accent}88, ${theme.purple}88)`, ...css.center, fontFamily: "Syne", fontWeight: 700, fontSize: 11, flexShrink: 0 }}>{u.avatar}</div>
                            <div>
                              <div style={{ fontSize: 13, fontWeight: 600 }}>{u.name}</div>
                              <div style={{ fontSize: 11, color: theme.muted }}>{u.email}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: "12px" }}><span style={css.badge(u.plan === "Enterprise" ? theme.gold : u.plan === "Pro" ? theme.accent : theme.muted)}>{u.plan}</span></td>
                        <td style={{ padding: "12px", fontSize: 13, fontWeight: 600 }}>{u.clips}</td>
                        <td style={{ padding: "12px", fontSize: 12, color: theme.muted }}>{u.joined}</td>
                        <td style={{ padding: "12px" }}><span style={css.badge(u.status === "banned" ? theme.danger : theme.accent)}>{u.status}</span></td>
                        <td style={{ padding: "12px" }}>
                          <div style={{ display: "flex", gap: 6 }}>
                            <button onClick={() => handleBan(u.id)} style={{ background: u.status === "banned" ? `${theme.accent}22` : `${theme.danger}22`, color: u.status === "banned" ? theme.accent : theme.danger, border: "none", borderRadius: 6, padding: "5px 10px", fontSize: 11, cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>
                              {u.status === "banned" ? "Unban" : "Ban"}
                            </button>
                            <button style={{ background: `${theme.danger}22`, color: theme.danger, border: "none", borderRadius: 6, padding: "5px 10px", fontSize: 11, cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Videos */}
          {activeTab === "videos" && (
            <div style={css.card}>
              <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 20 }}>All Generated Videos</div>
              <div style={{ display: "grid", gap: 12 }}>
                {[...MOCK_CLIPS, ...MOCK_CLIPS.slice(0,3)].map((c, i) => (
                  <div key={i} style={{ ...css.between, padding: "14px", background: theme.surface, borderRadius: 12, border: `1px solid ${theme.border}` }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      <div style={{ fontSize: 24 }}>{c.thumb}</div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{c.title}</div>
                        <div style={{ fontSize: 11, color: theme.muted }}>User: user{i+1}@example.com · {c.duration} · Score: {c.score}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      {c.platform.map(p => <span key={p} style={css.badge(theme.muted)}>{p}</span>)}
                      <button style={{ background: `${theme.danger}22`, color: theme.danger, border: "none", borderRadius: 6, padding: "5px 10px", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Plans */}
          {activeTab === "plans" && (
            <div style={{ display: "grid", gap: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
                {PLANS.map((p, i) => (
                  <div key={i} style={{ ...css.card, border: `1px solid ${p.color}44` }}>
                    <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 18, marginBottom: 4 }}>{p.name}</div>
                    <div style={{ fontFamily: "Syne", fontSize: 30, fontWeight: 800, color: p.color, marginBottom: 16 }}>${p.price}<span style={{ fontSize: 13, color: theme.muted, fontFamily: "DM Sans" }}>/mo</span></div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
                      <div><label style={css.label}>Clips Limit</label><input defaultValue={p.clips === -1 ? "Unlimited" : p.clips} style={css.input} /></div>
                      <div><label style={css.label}>Storage</label><input defaultValue={p.storage} style={css.input} /></div>
                    </div>
                    <button style={{ ...css.btn(p.color), width: "100%", fontSize: 13 }}>Save Changes</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* System */}
          {activeTab === "system" && (
            <div style={{ display: "grid", gap: 20 }}>
              <div style={css.card}>
                <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>Global Settings</div>
                <div style={{ display: "grid", gap: 16 }}>
                  <div style={{ ...css.between, padding: "14px 16px", background: theme.surface, borderRadius: 10, border: `1px solid ${theme.border}` }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>Watermark on Free Clips</div>
                      <div style={{ fontSize: 12, color: theme.muted }}>Show CreatorForge branding on free user exports</div>
                    </div>
                    <div onClick={() => setWatermark(!watermark)} style={{ width: 44, height: 24, borderRadius: 12, background: watermark ? theme.accent : theme.border, cursor: "pointer", transition: "all 0.25s", position: "relative", flexShrink: 0 }}>
                      <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: watermark ? 23 : 3, transition: "all 0.25s", boxShadow: "0 1px 4px rgba(0,0,0,0.3)" }} />
                    </div>
                  </div>
                  <div style={{ ...css.between, padding: "14px 16px", background: theme.surface, borderRadius: 10, border: `1px solid ${theme.border}` }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>Free Clips per Month</div>
                      <div style={{ fontSize: 12, color: theme.muted }}>Current limit: {freeclips} clips</div>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <button onClick={() => setFreeclips(Math.max(1, freeclips - 1))} style={{ ...css.btnGhost, padding: "6px 12px" }}>−</button>
                      <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 20, color: theme.accent, width: 32, textAlign: "center" }}>{freeclips}</span>
                      <button onClick={() => setFreeclips(freeclips + 1)} style={{ ...css.btn(), padding: "6px 12px" }}>+</button>
                    </div>
                  </div>
                  {[["Maintenance Mode", "Disable all processing temporarily"], ["Registration", "Allow new signups"], ["Email Notifications", "Send processing complete emails"]].map(([name, desc]) => (
                    <div key={name} style={{ ...css.between, padding: "14px 16px", background: theme.surface, borderRadius: 10, border: `1px solid ${theme.border}` }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{name}</div>
                        <div style={{ fontSize: 12, color: theme.muted }}>{desc}</div>
                      </div>
                      <ToggleSwitch default={name !== "Maintenance Mode"} />
                    </div>
                  ))}
                </div>
              </div>
              <div style={css.card}>
                <div style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 16 }}>API Keys & Integrations</div>
                {[["OpenAI / Whisper API", "sk-••••••••••••••••••••••••••••7g2a"], ["YouTube Data API", "AIza••••••••••••••••••••••••••Qx8p"], ["FFmpeg Path", "/usr/bin/ffmpeg"]].map(([n, v]) => (
                  <div key={n} style={{ marginBottom: 12 }}>
                    <label style={css.label}>{n}</label>
                    <input defaultValue={v} type="password" style={css.input} />
                  </div>
                ))}
                <button style={{ ...css.btn(), marginTop: 8 }}>Save All Keys</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ToggleSwitch({ default: def = true }) {
  const [on, setOn] = useState(def);
  return (
    <div onClick={() => setOn(!on)} style={{ width: 44, height: 24, borderRadius: 12, background: on ? theme.accent : theme.border, cursor: "pointer", transition: "all 0.25s", position: "relative", flexShrink: 0 }}>
      <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: on ? 23 : 3, transition: "all 0.25s", boxShadow: "0 1px 4px rgba(0,0,0,0.3)" }} />
    </div>
  );
}

// ── ROOT ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("landing");
  const [role, setRole] = useState(null);

  const handleLogin = (r) => {
    setRole(r);
    setPage(r === "admin" ? "admin" : "dashboard");
  };

  const navigate = (p) => {
    setPage(p);
    if (p === "landing") setRole(null);
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: theme.bg, color: theme.text, minHeight: "100vh" }}>
      <GlobalStyles />
      {page === "landing" && <LandingPage onNavigate={navigate} />}
      {page === "login" && <AuthPage mode="login" onNavigate={navigate} onLogin={handleLogin} />}
      {page === "signup" && <AuthPage mode="signup" onNavigate={navigate} onLogin={handleLogin} />}
      {page === "dashboard" && <Dashboard onNavigate={navigate} />}
      {page === "admin" && <AdminPanel onNavigate={navigate} />}
    </div>
  );
}
