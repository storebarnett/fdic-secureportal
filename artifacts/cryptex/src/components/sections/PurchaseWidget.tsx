import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, ShieldCheck } from "lucide-react";

const channels = ["ACH Debit", "ACH Credit", "Wire Transfer", "Card Payment", "Digital Transfer"];
const riskLevels = [
  { label: "Low Risk", color: "#34d399", bg: "rgba(52,211,153,0.1)" },
  { label: "Medium Risk", color: "#fbbf24", bg: "rgba(251,191,36,0.1)" },
  { label: "High Risk", color: "#f43f5e", bg: "rgba(244,63,94,0.1)" },
  { label: "Critical", color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
];

export default function PurchaseWidget() {
  const [channel, setChannel] = useState(channels[0]);
  const [amount, setAmount] = useState("125000");
  const [showChannelDrop, setShowChannelDrop] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const parsed = parseFloat(amount.replace(/,/g, "")) || 0;
  const riskIndex = parsed > 500000 ? 3 : parsed > 100000 ? 2 : parsed > 25000 ? 1 : 0;
  const risk = riskLevels[riskIndex];
  const score = Math.min(Math.round((parsed / 600000) * 95) + 5, 99);

  return (
    <section className="py-12 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6"
              style={{ background: "rgba(72,198,239,0.1)", border: "1px solid rgba(72,198,239,0.2)", color: "#48C6EF" }}>
              Secure ACH & Card Activity
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5 leading-tight">
              Verify and secure any transaction in seconds
            </h2>
            <p className="text-white/55 leading-relaxed mb-8">
              Enter a transaction, select the channel, and our engine scores it against 300+ fraud signatures instantly. Approve, hold, or cancel with one click.
            </p>
            <div className="flex flex-col gap-3">
              {["Live risk scoring on every submission", "Instant cancellation for flagged transactions", "Full audit trail for regulatory compliance"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-white/60">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#48C6EF]" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="lg:hidden mb-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
                style={{ background: "rgba(72,198,239,0.1)", border: "1px solid rgba(72,198,239,0.2)", color: "#48C6EF" }}>
                Secure ACH & Card Activity
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight mb-2 leading-tight">
                Verify any transaction instantly
              </h2>
              <p className="text-white/50 text-sm leading-relaxed">
                Scored against 300+ fraud signatures. Approve, hold, or cancel with one tap.
              </p>
            </div>

            <div className="rounded-3xl p-6 lg:p-8" style={{ background: "rgba(15,23,42,0.7)", border: "1px solid rgba(255,255,255,0.09)", backdropFilter: "blur(24px)", boxShadow: "0 30px 80px rgba(0,0,0,0.4), 0 0 40px rgba(93,95,239,0.08)" }}>
              <div className="flex items-center gap-2.5 mb-5 lg:mb-6">
                <img src="/fdic-icon.webp" alt="FDIC" className="w-6 h-6 rounded-full object-cover" />
                <span className="text-sm font-semibold text-white">Transaction Security Check</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-white/40 font-medium mb-2 block uppercase tracking-wider">Transaction Amount (USD)</label>
                  <div className="flex items-center gap-3 rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <span className="text-white/40 font-medium">$</span>
                    <input
                      type="text"
                      value={amount}
                      onChange={(e) => { setAmount(e.target.value); setSubmitted(false); }}
                      className="flex-1 bg-transparent text-xl font-bold text-white outline-none placeholder-white/20 min-w-0"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-white/40 font-medium mb-2 block uppercase tracking-wider">Payment Channel</label>
                  <div className="relative">
                    <button
                      onClick={() => setShowChannelDrop(!showChannelDrop)}
                      className="w-full flex items-center justify-between rounded-2xl p-4 text-sm font-medium text-white/80"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      {channel}
                      <ChevronDown className={`w-4 h-4 text-white/40 transition-transform ${showChannelDrop ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {showChannelDrop && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.96 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-0 right-0 top-full mt-2 rounded-2xl overflow-hidden z-10"
                          style={{ background: "rgba(15,23,42,0.98)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(20px)" }}
                        >
                          {channels.map((c) => (
                            <button key={c} onClick={() => { setChannel(c); setShowChannelDrop(false); setSubmitted(false); }}
                              className={`w-full text-left px-4 py-3 text-sm hover:bg-white/5 transition-colors ${c === channel ? "text-white font-semibold" : "text-white/60"}`}>
                              {c}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="rounded-2xl p-4"
                      style={{ background: `${risk.bg}`, border: `1px solid ${risk.color}30` }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-white/70">Risk Assessment</span>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: risk.bg, color: risk.color }}>
                          {risk.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${score}%` }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{ background: risk.color }}
                          />
                        </div>
                        <span className="text-xs font-bold" style={{ color: risk.color }}>{score}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between text-xs text-white/40 px-1">
                  <span>Coverage</span>
                  <span className="text-white/60">FDIC Part 364 compliant</span>
                </div>

                <motion.button
                  onClick={() => setSubmitted(true)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-2xl text-white font-semibold flex items-center justify-center gap-2 mt-2"
                  style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)", boxShadow: "0 0 30px rgba(93,95,239,0.35)" }}
                >
                  <ShieldCheck className="w-4 h-4" />
                  Verify Transaction
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>

              <p className="text-center text-xs text-white/25 mt-5">
                Analysis powered by FDIC SecureShield. Results logged for audit compliance.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
