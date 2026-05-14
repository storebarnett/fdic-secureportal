import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import {
  Activity, Shield, AlertTriangle, CheckCircle, LayoutDashboard,
  FileText, Bell, Settings, LogOut, X, ChevronRight, Wifi,
  TrendingDown, TrendingUp, Clock, Filter, Search, ArrowLeft,
  Ban, ShieldCheck, Flag, Eye, RefreshCw,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type Status = "Cleared" | "Flagged" | "Pending" | "Under Review" | "Cancelled";
type Channel = "ACH Debit" | "ACH Credit" | "Wire" | "Card" | "Digital";

interface Tx {
  id: string;
  channel: Channel;
  amount: number;
  institution: string;
  routing: string;
  accountLast4: string;
  status: Status;
  timestamp: Date;
  riskScore: number;
  note: string;
}

// ─── Data generation ──────────────────────────────────────────────────────────
const institutions = [
  "Midwest Community Bank", "Heritage National", "Atlantic FCU", "Pacific Trust",
  "Summit Savings", "Riverside Bank", "Pinnacle Financial", "Liberty Credit Union",
  "Keystone Bank", "Cascade Federal", "Meridian Trust", "First Republic Savings",
  "Valley National Bank", "Coastal Federal Credit", "Green Mountain Savings",
];
const channels: Channel[] = ["ACH Debit", "ACH Credit", "Wire", "Card", "Digital"];
const notes = [
  "Velocity check passed", "Beneficiary not in whitelist", "Amount exceeds daily limit",
  "New payee — first transaction", "Duplicate reference number", "Unusual hour — off-hours transfer",
  "Geo mismatch detected", "Passed all checks", "Counterparty under review", "Routine payroll batch",
];

function randAmount(ch: Channel) {
  if (ch === "Wire") return Math.floor(Math.random() * 490000 + 10000);
  if (ch.startsWith("ACH")) return Math.floor(Math.random() * 90000 + 500);
  return Math.floor(Math.random() * 15000 + 50);
}
function randRouting() { return `${Math.floor(Math.random() * 900000000 + 100000000)}`; }
function randAccount() { return `${Math.floor(Math.random() * 9000 + 1000)}`; }

function generateTx(): Tx {
  const channel = channels[Math.floor(Math.random() * channels.length)];
  const amount = randAmount(channel);
  const risk = Math.floor(Math.random() * 100);
  const status: Status =
    risk > 82 ? "Flagged" :
    risk > 68 ? "Under Review" :
    risk > 50 ? "Pending" :
    risk < 4  ? "Cancelled" : "Cleared";
  return {
    id: `TXN-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    channel, amount,
    institution: institutions[Math.floor(Math.random() * institutions.length)],
    routing: randRouting(),
    accountLast4: randAccount(),
    status, riskScore: risk, timestamp: new Date(),
    note: notes[Math.floor(Math.random() * notes.length)],
  };
}

// ─── Config ───────────────────────────────────────────────────────────────────
const STATUS_CFG: Record<Status, { color: string; bg: string; label: string }> = {
  Cleared:        { color: "#34d399", bg: "rgba(52,211,153,0.12)",  label: "Cleared" },
  Flagged:        { color: "#f43f5e", bg: "rgba(244,63,94,0.12)",   label: "Flagged" },
  Pending:        { color: "#fbbf24", bg: "rgba(251,191,36,0.12)",  label: "Pending" },
  "Under Review": { color: "#60a5fa", bg: "rgba(96,165,250,0.12)",  label: "Under Review" },
  Cancelled:      { color: "#a78bfa", bg: "rgba(167,139,250,0.12)", label: "Cancelled" },
};
const CHANNEL_CFG: Record<Channel, { color: string; short: string }> = {
  "ACH Debit":  { color: "#5D5FEF", short: "ACH-D" },
  "ACH Credit": { color: "#48C6EF", short: "ACH-C" },
  Wire:         { color: "#f59e0b", short: "WIRE" },
  Card:         { color: "#8b5cf6", short: "CARD" },
  Digital:      { color: "#06b6d4", short: "DGTL" },
};

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(n);
const fmtTime = (d: Date) =>
  d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });

const SEED = 18;
const MAX = 80;
const INTERVAL = 2000;

// ─── Mini Sparkline ───────────────────────────────────────────────────────────
function Sparkline({ values, color }: { values: number[]; color: string }) {
  if (values.length < 2) return null;
  const max = Math.max(...values, 1);
  const w = 120; const h = 36;
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - (v / max) * h;
    return `${x},${y}`;
  });
  const d = `M ${pts.join(" L ")}`;
  const fill = `M 0,${h} L ${pts.join(" L ")} L ${w},${h} Z`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
      <defs>
        <linearGradient id={`sg-${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={fill} fill={`url(#sg-${color.replace("#","")})`} />
      <path d={d} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Channel Bar Chart ────────────────────────────────────────────────────────
function ChannelChart({ txs }: { txs: Tx[] }) {
  const totals = channels.map(ch => ({
    ch, vol: txs.filter(t => t.channel === ch).reduce((s, t) => s + t.amount, 0),
    count: txs.filter(t => t.channel === ch).length,
  }));
  const maxVol = Math.max(...totals.map(t => t.vol), 1);
  return (
    <div className="flex flex-col gap-3">
      {totals.map(({ ch, vol, count }) => {
        const cfg = CHANNEL_CFG[ch];
        const pct = (vol / maxVol) * 100;
        return (
          <div key={ch} className="flex items-center gap-3">
            <span className="text-xs font-mono text-white/40 w-12 flex-shrink-0">{cfg.short}</span>
            <div className="flex-1 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: cfg.color }}
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-xs font-semibold text-white">{fmt(vol)}</div>
              <div className="text-[10px] text-white/30">{count} txns</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Detail Panel ─────────────────────────────────────────────────────────────
function DetailPanel({ tx, onClose, onAction }: {
  tx: Tx;
  onClose: () => void;
  onAction: (id: string, s: Status) => void;
}) {
  const sc = STATUS_CFG[tx.status];
  const cc = CHANNEL_CFG[tx.channel];
  const [acting, setActing] = useState<string | null>(null);

  const act = (next: Status, label: string) => {
    setActing(label);
    setTimeout(() => { onAction(tx.id, next); setActing(null); }, 700);
  };

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "100%", opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed top-0 right-0 bottom-0 w-full max-w-md z-50 flex flex-col"
      style={{ background: "rgba(10,15,30,0.98)", backdropFilter: "blur(24px)", borderLeft: "1px solid rgba(255,255,255,0.08)", boxShadow: "-30px 0 80px rgba(0,0,0,0.5)" }}
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
        <div>
          <div className="text-xs text-white/40 font-mono mb-0.5">Transaction Details</div>
          <div className="text-sm font-bold text-white font-mono">{tx.id}</div>
        </div>
        <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-all">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
        <div className="rounded-2xl p-4" style={{ background: sc.bg, border: `1px solid ${sc.color}25` }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-white/50 uppercase tracking-wider">Status</span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5" style={{ background: sc.bg, color: sc.color }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: sc.color }} />
              {tx.status}
            </span>
          </div>
          <div className="text-3xl font-bold text-white">{fmt(tx.amount)}</div>
          <div className="text-xs text-white/40 mt-1">{tx.channel} · {fmtTime(tx.timestamp)}</div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Institution", value: tx.institution },
            { label: "Routing #", value: tx.routing },
            { label: "Account", value: `••••${tx.accountLast4}` },
            { label: "Channel", value: tx.channel },
          ].map(item => (
            <div key={item.label} className="rounded-2xl p-3.5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="text-[10px] text-white/35 uppercase tracking-widest mb-1">{item.label}</div>
              <div className="text-sm font-semibold text-white">{item.value}</div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="text-[10px] text-white/35 uppercase tracking-widest mb-3">Risk Assessment</div>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex-1 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
              <div className="h-full rounded-full transition-all duration-500"
                style={{ width: `${tx.riskScore}%`, background: tx.riskScore > 65 ? "#f43f5e" : tx.riskScore > 45 ? "#fbbf24" : "#34d399" }} />
            </div>
            <span className="text-sm font-bold" style={{ color: tx.riskScore > 65 ? "#f43f5e" : tx.riskScore > 45 ? "#fbbf24" : "#34d399" }}>{tx.riskScore}</span>
          </div>
          <p className="text-xs text-white/45 mt-3 leading-relaxed">{tx.note}</p>
        </div>

        {tx.status !== "Cleared" && tx.status !== "Cancelled" && (
          <div>
            <div className="text-[10px] text-white/35 uppercase tracking-widest mb-3">Actions</div>
            <div className="flex flex-col gap-2">
              {tx.status !== "Cleared" && (
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                  onClick={() => act("Cleared", "approve")}
                  disabled={!!acting}
                  className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold text-white disabled:opacity-60 transition-opacity"
                  style={{ background: "rgba(52,211,153,0.15)", border: "1px solid rgba(52,211,153,0.25)" }}>
                  {acting === "approve"
                    ? <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"/></svg>
                    : <ShieldCheck className="w-4 h-4 text-emerald-400" />}
                  <span className="text-emerald-400">Approve & Clear Transaction</span>
                </motion.button>
              )}
              {tx.status !== "Flagged" && (
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                  onClick={() => act("Flagged", "flag")}
                  disabled={!!acting}
                  className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold disabled:opacity-60 transition-opacity"
                  style={{ background: "rgba(244,63,94,0.12)", border: "1px solid rgba(244,63,94,0.25)" }}>
                  {acting === "flag"
                    ? <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"/></svg>
                    : <Flag className="w-4 h-4 text-[#f43f5e]" />}
                  <span className="text-[#f43f5e]">Flag for Investigation</span>
                </motion.button>
              )}
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={() => act("Cancelled", "cancel")}
                disabled={!!acting}
                className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold disabled:opacity-60 transition-opacity"
                style={{ background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.2)" }}>
                {acting === "cancel"
                  ? <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"/></svg>
                  : <Ban className="w-4 h-4 text-[#a78bfa]" />}
                <span className="text-[#a78bfa]">Cancel & Return Transaction</span>
              </motion.button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const [, navigate] = useLocation();
  const [txs, setTxs] = useState<Tx[]>(() =>
    Array.from({ length: SEED }, () => ({
      ...generateTx(),
      timestamp: new Date(Date.now() - Math.random() * 120000),
    })).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
  );
  const [newIds, setNewIds] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<Tx | null>(null);
  const [filter, setFilter] = useState<Status | "All">("All");
  const [search, setSearch] = useState("");
  const [paused, setPaused] = useState(false);
  const [activeNav, setActiveNav] = useState("transactions");
  const [sparkData, setSparkData] = useState<number[]>([2, 5, 3, 8, 6, 9, 7, 12, 10, 14]);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const interval = setInterval(() => {
      if (pausedRef.current) return;
      const tx = generateTx();
      setTxs(prev => [tx, ...prev].slice(0, MAX));
      setNewIds(prev => new Set([...prev, tx.id]));
      setTimeout(() => setNewIds(prev => { const n = new Set(prev); n.delete(tx.id); return n; }), 4000);
      setSparkData(prev => [...prev.slice(-9), Math.floor(Math.random() * 15) + 5]);
    }, INTERVAL);
    return () => clearInterval(interval);
  }, []);

  const updateStatus = useCallback((id: string, status: Status) => {
    setTxs(prev => prev.map(t => t.id === id ? { ...t, status } : t));
    setSelected(prev => prev?.id === id ? { ...prev, status } : prev);
  }, []);

  const filtered = txs.filter(t => {
    if (filter !== "All" && t.status !== filter) return false;
    if (search && !t.institution.toLowerCase().includes(search.toLowerCase()) && !t.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total: txs.length,
    flagged: txs.filter(t => t.status === "Flagged").length,
    cleared: txs.filter(t => t.status === "Cleared").length,
    volume: txs.reduce((s, t) => s + t.amount, 0),
  };

  const navItems = [
    { id: "overview", icon: LayoutDashboard, label: "Overview" },
    { id: "transactions", icon: Activity, label: "Transactions" },
    { id: "alerts", icon: AlertTriangle, label: "Alerts", badge: stats.flagged },
    { id: "compliance", icon: FileText, label: "Compliance" },
    { id: "settings", icon: Settings, label: "Settings" },
  ];

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#030712" }}>
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 flex flex-col border-r border-white/5 z-10"
        style={{ background: "rgba(10,15,30,0.9)", backdropFilter: "blur(20px)" }}>
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-white/5">
          <img src="/fdic-icon.webp" alt="FDIC" className="w-7 h-7 rounded-full object-cover flex-shrink-0" />
          <div className="leading-none">
            <div className="text-white font-bold text-sm">SecureShield</div>
            <div className="text-white/30 text-[9px] uppercase tracking-widest mt-0.5">SOC Portal</div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(({ id, icon: Icon, label, badge }) => (
            <button key={id} onClick={() => setActiveNav(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 ${activeNav === id ? "text-white font-medium" : "text-white/45 hover:text-white/70 hover:bg-white/4"}`}
              style={activeNav === id ? { background: "rgba(93,95,239,0.15)", color: "white" } : {}}>
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1 text-left">{label}</span>
              {badge !== undefined && badge > 0 && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-[#f43f5e]" style={{ background: "rgba(244,63,94,0.15)" }}>
                  {badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="px-3 pb-4 border-t border-white/5 pt-4 space-y-0.5">
          <button onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-white/70 hover:bg-white/4 transition-all">
            <ArrowLeft className="w-4 h-4" />
            Back to site
          </button>
          <button
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-white/70 hover:bg-white/4 transition-all">
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center justify-between px-6 py-3 border-b border-white/5 flex-shrink-0"
          style={{ background: "rgba(10,15,30,0.8)", backdropFilter: "blur(20px)" }}>
          <div className="flex items-center gap-4">
            <h1 className="text-base font-bold text-white capitalize">{activeNav}</h1>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <Wifi className="w-3 h-3" />
              Live
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/25" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search transactions…"
                className="bg-white/5 border border-white/8 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-white/25 outline-none w-52 transition-all"
                style={{ border: "1px solid rgba(255,255,255,0.07)" }}
                onFocus={e => (e.currentTarget.style.borderColor = "rgba(93,95,239,0.4)")}
                onBlur={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)")}
              />
            </div>
            <button
              onClick={() => setPaused(p => !p)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${paused ? "text-[#fbbf24]" : "text-white/50 hover:text-white/80"}`}
              style={paused ? { background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.2)" } : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
              {paused ? <><Eye className="w-3.5 h-3.5" /> Paused</> : <><RefreshCw className="w-3.5 h-3.5" /> Live</>}
            </button>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)" }}>
              J
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Transactions", value: stats.total.toLocaleString(), sub: "Last 80 events", icon: Activity, color: "#5D5FEF", spark: sparkData },
              { label: "Volume Processed", value: `$${(stats.volume / 1e6).toFixed(1)}M`, sub: "Cumulative session", icon: TrendingUp, color: "#48C6EF", spark: sparkData.map(v => v * 12000) },
              { label: "Threats Flagged", value: stats.flagged.toString(), sub: `${((stats.flagged / Math.max(stats.total, 1)) * 100).toFixed(1)}% of total`, icon: AlertTriangle, color: "#f43f5e", spark: sparkData.map(v => Math.max(0, v - 10)) },
              { label: "Cleared", value: stats.cleared.toString(), sub: "Auto-approved", icon: CheckCircle, color: "#34d399", spark: sparkData.map(v => v + 3) },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="rounded-2xl p-4 flex flex-col gap-3"
                  style={{ background: "rgba(15,23,42,0.7)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${s.color}18` }}>
                      <Icon className="w-4 h-4" style={{ color: s.color }} />
                    </div>
                    <Sparkline values={s.spark} color={s.color} />
                  </div>
                  <div>
                    <motion.div key={s.value} initial={{ opacity: 0.5 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
                      className="text-2xl font-bold text-white tabular-nums">{s.value}</motion.div>
                    <div className="text-[11px] text-white/35 mt-0.5">{s.label} · {s.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-5">
            {/* Transaction Table */}
            <div className="col-span-2 rounded-3xl overflow-hidden"
              style={{ background: "rgba(10,15,30,0.8)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-[#5D5FEF]" />
                  <span className="text-xs font-semibold text-white/70">Live Transaction Feed</span>
                  <span className="text-[10px] text-white/30">· {filtered.length} shown</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Filter className="w-3 h-3 text-white/30" />
                  {(["All", "Cleared", "Flagged", "Pending", "Under Review", "Cancelled"] as const).map(f => (
                    <button key={f} onClick={() => setFilter(f)}
                      className={`text-[10px] font-medium px-2 py-1 rounded-lg transition-all ${filter === f ? "text-white" : "text-white/30 hover:text-white/60"}`}
                      style={filter === f ? { background: "rgba(93,95,239,0.2)", color: "#8B8EF8" } : {}}>
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid px-4 py-2 gap-2 border-b border-white/5"
                style={{ gridTemplateColumns: "1.4fr 90px 100px 70px 70px 95px 24px" }}>
                {["Transaction / Institution", "Channel", "Amount", "Risk", "Time", "Status", ""].map(h => (
                  <span key={h} className="text-[10px] font-semibold text-white/25 uppercase tracking-widest">{h}</span>
                ))}
              </div>

              <div className="overflow-y-auto" style={{ height: "380px", scrollbarWidth: "none" }}>
                <div className="px-3 py-1">
                  <AnimatePresence initial={false} mode="popLayout">
                    {filtered.map(tx => {
                      const sc = STATUS_CFG[tx.status];
                      const cc = CHANNEL_CFG[tx.channel];
                      const isNew = newIds.has(tx.id);
                      const isSelected = selected?.id === tx.id;
                      return (
                        <motion.div
                          key={tx.id}
                          layout
                          initial={isNew ? { opacity: 0, y: -20 } : false}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          onClick={() => setSelected(isSelected ? null : tx)}
                          className="grid items-center gap-2 px-2 py-2.5 rounded-xl cursor-pointer transition-all duration-150 group"
                          style={{
                            gridTemplateColumns: "1.4fr 90px 100px 70px 70px 95px 24px",
                            background: isSelected ? "rgba(93,95,239,0.1)" : undefined,
                            border: isSelected ? "1px solid rgba(93,95,239,0.25)" : "1px solid transparent",
                          }}
                          onMouseEnter={e => { if (!isSelected) (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.03)"; }}
                          onMouseLeave={e => { if (!isSelected) (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[11px] font-mono font-semibold text-white/50">{tx.id}</span>
                              {isNew && (
                                <motion.span initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: 3, duration: 1 }}
                                  className="text-[8px] font-bold text-[#48C6EF] px-1 py-0.5 rounded" style={{ background: "rgba(72,198,239,0.1)" }}>
                                  NEW
                                </motion.span>
                              )}
                            </div>
                            <div className="text-[11px] text-white/60 truncate">{tx.institution}</div>
                          </div>
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-lg text-center" style={{ background: `${cc.color}18`, color: cc.color }}>
                            {cc.short}
                          </span>
                          <span className="text-xs font-bold text-white tabular-nums text-right">{fmt(tx.amount)}</span>
                          <div className="flex items-center gap-1">
                            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: tx.riskScore > 65 ? "#f43f5e" : tx.riskScore > 45 ? "#fbbf24" : "#34d399" }} />
                            <span className="text-[11px] font-mono text-white/45">{tx.riskScore}</span>
                          </div>
                          <span className="text-[11px] font-mono text-white/30">{fmtTime(tx.timestamp)}</span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1" style={{ background: sc.bg, color: sc.color }}>
                            <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: sc.color }} />
                            {sc.label}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-white/20 group-hover:text-white/50 transition-colors" />
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Right panel */}
            <div className="flex flex-col gap-4">
              <div className="rounded-3xl p-5" style={{ background: "rgba(10,15,30,0.8)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="flex items-center gap-2 mb-4">
                  <TrendingDown className="w-3.5 h-3.5 text-[#48C6EF]" />
                  <span className="text-xs font-semibold text-white/70">Volume by Channel</span>
                </div>
                <ChannelChart txs={txs} />
              </div>

              <div className="rounded-3xl p-5 flex-1" style={{ background: "rgba(10,15,30,0.8)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#f43f5e]" />
                  <span className="text-xs font-semibold text-white/70">Active Alerts</span>
                </div>
                <div className="flex flex-col gap-2 overflow-y-auto" style={{ maxHeight: "220px", scrollbarWidth: "none" }}>
                  <AnimatePresence>
                    {txs.filter(t => t.status === "Flagged").slice(0, 8).map((tx) => (
                      <motion.button
                        key={tx.id}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => setSelected(tx)}
                        className="flex items-start gap-2.5 p-2.5 rounded-xl text-left hover:bg-white/4 transition-colors"
                        style={{ background: "rgba(244,63,94,0.06)", border: "1px solid rgba(244,63,94,0.15)" }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f43f5e] flex-shrink-0 mt-1.5 animate-pulse" />
                        <div className="min-w-0">
                          <div className="text-[11px] font-semibold text-[#f43f5e]">{fmt(tx.amount)}</div>
                          <div className="text-[10px] text-white/40 truncate">{tx.institution}</div>
                          <div className="text-[10px] text-white/25 font-mono">{tx.id}</div>
                        </div>
                        <ChevronRight className="w-3 h-3 text-white/20 flex-shrink-0 mt-1" />
                      </motion.button>
                    ))}
                    {txs.filter(t => t.status === "Flagged").length === 0 && (
                      <div className="flex flex-col items-center justify-center py-6 gap-2">
                        <CheckCircle className="w-6 h-6 text-emerald-400/50" />
                        <span className="text-xs text-white/30">No active threats</span>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="rounded-3xl p-4" style={{ background: "rgba(10,15,30,0.8)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-white/35 uppercase tracking-widest">Shield Status</span>
                  <span className="text-[10px] text-emerald-400 font-semibold">All Systems Nominal</span>
                </div>
                {[{ label: "ACH Monitor", ok: true }, { label: "Wire Guard", ok: true }, { label: "Card Verify", ok: true }, { label: "Anomaly Engine", ok: true }].map(s => (
                  <div key={s.label} className="flex items-center justify-between py-1.5 border-b border-white/4 last:border-0">
                    <span className="text-xs text-white/40">{s.label}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span className="text-[10px] text-emerald-400 font-medium">Online</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Panel */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(2px)" }}
              onClick={() => setSelected(null)}
            />
            <DetailPanel tx={selected} onClose={() => setSelected(null)} onAction={updateStatus} />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
