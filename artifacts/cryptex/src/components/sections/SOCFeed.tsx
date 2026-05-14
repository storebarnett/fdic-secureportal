import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Shield, AlertTriangle, Clock, Wifi } from "lucide-react";

type Status = "Cleared" | "Flagged" | "Pending" | "Under Review" | "Cancelled";
type Channel = "ACH Debit" | "ACH Credit" | "Wire" | "Card" | "Digital";

interface TxEvent {
  id: string;
  channel: Channel;
  amount: number;
  institution: string;
  routing: string;
  status: Status;
  timestamp: Date;
  riskScore: number;
}

const institutions = [
  "Midwest Community Bank", "Heritage National", "Atlantic FCU", "Pacific Trust",
  "Summit Savings", "Riverside Bank", "Pinnacle Financial", "Liberty Credit Union",
  "Keystone Bank", "Cascade Federal", "Meridian Trust", "First Republic Savings",
];

const channels: Channel[] = ["ACH Debit", "ACH Credit", "Wire", "Card", "Digital"];

const statusWeights: Status[] = [
  "Cleared", "Cleared", "Cleared", "Cleared", "Cleared",
  "Pending", "Pending",
  "Flagged",
  "Under Review",
  "Cancelled",
];

const statusConfig: Record<Status, { color: string; bg: string; dot: string }> = {
  Cleared:      { color: "#34d399", bg: "rgba(52,211,153,0.12)",  dot: "#34d399" },
  Flagged:      { color: "#f43f5e", bg: "rgba(244,63,94,0.12)",   dot: "#f43f5e" },
  Pending:      { color: "#fbbf24", bg: "rgba(251,191,36,0.12)",  dot: "#fbbf24" },
  "Under Review": { color: "#60a5fa", bg: "rgba(96,165,250,0.12)", dot: "#60a5fa" },
  Cancelled:    { color: "#a78bfa", bg: "rgba(167,139,250,0.12)", dot: "#a78bfa" },
};

const channelConfig: Record<Channel, { color: string }> = {
  "ACH Debit":  { color: "#5D5FEF" },
  "ACH Credit": { color: "#48C6EF" },
  Wire:         { color: "#f59e0b" },
  Card:         { color: "#8b5cf6" },
  Digital:      { color: "#06b6d4" },
};

function randomRouting() {
  return `${Math.floor(Math.random() * 900000000) + 100000000}`;
}

function randomAmount(channel: Channel) {
  if (channel === "Wire") return Math.floor(Math.random() * 480000 + 20000);
  if (channel === "ACH Debit" || channel === "ACH Credit") return Math.floor(Math.random() * 95000 + 1000);
  return Math.floor(Math.random() * 18000 + 100);
}

function generateTx(): TxEvent {
  const channel = channels[Math.floor(Math.random() * channels.length)];
  const amount = randomAmount(channel);
  const riskScore = Math.floor(Math.random() * 100);
  let status: Status;
  if (riskScore > 80) status = "Flagged";
  else if (riskScore > 65) status = "Under Review";
  else if (riskScore > 45) status = "Pending";
  else if (riskScore < 5) status = "Cancelled";
  else status = "Cleared";

  return {
    id: `TXN-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    channel,
    amount,
    institution: institutions[Math.floor(Math.random() * institutions.length)],
    routing: randomRouting(),
    status,
    timestamp: new Date(),
    riskScore,
  };
}

function fmt(amount: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(amount);
}

function fmtTime(d: Date) {
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
}

function TxRow({ tx, isNew }: { tx: TxEvent; isNew: boolean }) {
  const sc = statusConfig[tx.status];
  const cc = channelConfig[tx.channel];

  return (
    <motion.div
      layout
      initial={isNew ? { opacity: 0, y: -24, scale: 0.98 } : false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="grid items-center gap-3 px-4 py-3 rounded-2xl group hover:bg-white/[0.03] transition-colors duration-150"
      style={{
        gridTemplateColumns: "1fr 110px 120px 90px 80px 100px",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <div className="flex flex-col min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-semibold text-white/60">{tx.id}</span>
          {isNew && (
            <motion.span
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ delay: 3, duration: 1 }}
              className="text-[9px] font-bold text-[#48C6EF] px-1.5 py-0.5 rounded-full"
              style={{ background: "rgba(72,198,239,0.12)" }}
            >
              NEW
            </motion.span>
          )}
        </div>
        <span className="text-xs text-white/35 truncate">{tx.institution}</span>
      </div>

      <span
        className="text-xs font-semibold px-2.5 py-1 rounded-full text-center"
        style={{ background: `${cc.color}18`, color: cc.color }}
      >
        {tx.channel}
      </span>

      <span className="text-sm font-bold text-white tabular-nums text-right">{fmt(tx.amount)}</span>

      <div className="flex items-center gap-1.5 justify-center">
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: tx.riskScore > 65 ? "#f43f5e" : tx.riskScore > 45 ? "#fbbf24" : "#34d399" }} />
        <span className="text-xs font-mono text-white/50">{tx.riskScore}</span>
      </div>

      <span className="text-xs font-mono text-white/35 text-center">{fmtTime(tx.timestamp)}</span>

      <div className="flex justify-end">
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5"
          style={{ background: sc.bg, color: sc.color }}
        >
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: sc.dot }} />
          {tx.status}
        </span>
      </div>
    </motion.div>
  );
}

const SEED_COUNT = 12;
const MAX_ROWS = 40;
const INTERVAL_MS = 1800;

export default function SOCFeed() {
  const [events, setEvents] = useState<TxEvent[]>(() =>
    Array.from({ length: SEED_COUNT }, () => ({
      ...generateTx(),
      timestamp: new Date(Date.now() - Math.random() * 60000),
    })).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
  );
  const [newIds, setNewIds] = useState<Set<string>>(new Set());
  const [stats, setStats] = useState({ total: SEED_COUNT, flagged: 0, cleared: 0, volume: 0 });
  const [connected, setConnected] = useState(true);

  useEffect(() => {
    let total = SEED_COUNT;
    let flagged = events.filter(e => e.status === "Flagged").length;
    let cleared = events.filter(e => e.status === "Cleared").length;
    let volume = events.reduce((s, e) => s + e.amount, 0);
    setStats({ total, flagged, cleared, volume });

    const interval = setInterval(() => {
      const tx = generateTx();
      setEvents(prev => [tx, ...prev].slice(0, MAX_ROWS));
      setNewIds(prev => new Set([...prev, tx.id]));
      setTimeout(() => setNewIds(prev => { const n = new Set(prev); n.delete(tx.id); return n; }), 4000);

      total++;
      if (tx.status === "Flagged") flagged++;
      if (tx.status === "Cleared") cleared++;
      volume += tx.amount;
      setStats({ total, flagged, cleared, volume });
    }, INTERVAL_MS);

    return () => clearInterval(interval);
  }, []);

  const threatRate = stats.total > 0 ? ((stats.flagged / stats.total) * 100).toFixed(1) : "0.0";

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6"
            style={{ background: "rgba(93,95,239,0.1)", border: "1px solid rgba(93,95,239,0.2)", color: "#8B8EF8" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live Feed
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5">
            Security Operations Center
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Every transaction that enters our monitoring network — scored, classified, and acted on in real time. This is what $9.1B in prevented fraud looks like.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-3xl overflow-hidden"
          style={{
            background: "rgba(10, 15, 30, 0.9)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(24px)",
            boxShadow: "0 40px 100px rgba(0,0,0,0.5), 0 0 60px rgba(93,95,239,0.08)",
          }}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#f43f5e]" />
                <div className="w-3 h-3 rounded-full bg-[#fbbf24]" />
                <div className="w-3 h-3 rounded-full bg-[#34d399]" />
              </div>
              <div className="flex items-center gap-2 ml-2">
                <Activity className="w-3.5 h-3.5 text-[#5D5FEF]" />
                <span className="text-xs font-semibold text-white/60 tracking-wide">FDIC SECURESHIELD — SOC TERMINAL v2.4</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                <Wifi className="w-3 h-3" />
                <span className="font-medium">Connected</span>
              </div>
              <span className="text-xs font-mono text-white/30">
                {new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 border-b border-white/5">
            {[
              { label: "Transactions Monitored", value: stats.total.toLocaleString(), icon: Activity, color: "#5D5FEF" },
              { label: "Volume Processed", value: `$${(stats.volume / 1e6).toFixed(1)}M`, icon: Shield, color: "#48C6EF" },
              { label: "Threats Flagged", value: stats.flagged.toLocaleString(), icon: AlertTriangle, color: "#f43f5e" },
              { label: "Threat Rate", value: `${threatRate}%`, icon: Clock, color: stats.flagged > 3 ? "#f43f5e" : "#34d399" },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className={`px-5 py-4 ${i % 2 === 0 ? "border-r border-white/5" : ""} ${i < 2 ? "border-b sm:border-b-0 border-white/5" : ""} ${i === 1 ? "sm:border-r border-white/5" : ""}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-3.5 h-3.5" style={{ color: s.color }} />
                    <span className="text-[10px] text-white/35 uppercase tracking-widest">{s.label}</span>
                  </div>
                  <motion.div
                    key={s.value}
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="text-xl font-bold tabular-nums"
                    style={{ color: s.color }}
                  >
                    {s.value}
                  </motion.div>
                </div>
              );
            })}
          </div>

          <div className="overflow-x-auto">
            <div style={{ minWidth: "640px" }}>
              <div className="px-4 py-2 border-b border-white/5">
                <div
                  className="grid gap-3 px-2 py-1"
                  style={{ gridTemplateColumns: "1fr 110px 120px 90px 80px 100px" }}
                >
                  {["Transaction / Institution", "Channel", "Amount", "Risk", "Time", "Status"].map((h) => (
                    <span key={h} className="text-[10px] font-semibold text-white/25 uppercase tracking-widest">{h}</span>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden" style={{ height: "420px" }}>
                <div className="absolute inset-x-0 bottom-0 h-20 z-10 pointer-events-none"
                  style={{ background: "linear-gradient(to top, rgba(10,15,30,0.95), transparent)" }} />
                <div className="overflow-y-auto h-full px-4 py-2 space-y-0.5"
                  style={{ scrollbarWidth: "none" }}>
                  <AnimatePresence initial={false} mode="popLayout">
                    {events.map((tx) => (
                      <TxRow key={tx.id} tx={tx} isNew={newIds.has(tx.id)} />
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              <div className="px-6 py-3 border-t border-white/5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-wrap">
                  {Object.entries(statusConfig).map(([status, cfg]) => (
                    <div key={status} className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: cfg.dot }} />
                      <span className="text-[10px] text-white/30">{status}</span>
                    </div>
                  ))}
                </div>
                <span className="text-[10px] font-mono text-white/25 whitespace-nowrap">
                  {INTERVAL_MS}ms · {MAX_ROWS} rows
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
