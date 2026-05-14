import { motion } from "framer-motion";

const features = [
  {
    num: "01",
    title: "Real-time Fraud Alerts",
    description: "Suspicious activity is flagged in under 300ms. Every transaction passes through our behavioral model before it clears — no batch processing, no delays.",
    stat: "< 300ms",
    statLabel: "Detection latency",
  },
  {
    num: "02",
    title: "Transaction Monitoring",
    description: "Continuous surveillance across ACH, wire, card, and digital channels. 300+ threat signatures updated daily from live FDIC fraud intelligence feeds.",
    stat: "300+",
    statLabel: "Threat signatures",
  },
  {
    num: "03",
    title: "FDIC-Grade Compliance",
    description: "Every protection layer is built to meet or exceed FDIC examination standards. Audit-ready logs, automated reporting, zero manual intervention required.",
    stat: "100%",
    statLabel: "Audit-ready coverage",
  },
  {
    num: "04",
    title: "Instant Payment Cancellation",
    description: "Flag and halt a suspicious transaction before it clears. Direct API integration with core banking systems — intervention happens in the same request cycle.",
    stat: "0ms",
    statLabel: "Cancellation delay",
  },
  {
    num: "05",
    title: "24/7 Security Operations",
    description: "Human analysts review every high-severity threat within 90 seconds. Not the next business day — within the same transaction window.",
    stat: "90s",
    statLabel: "Human review SLA",
  },
  {
    num: "06",
    title: "Anomaly Detection Engine",
    description: "ML models trained on decades of FDIC fraud data surface behavioral patterns that rule-based systems can't see. Learns your institution's baseline in 72 hours.",
    stat: "72h",
    statLabel: "Baseline training",
  },
];

export default function Features() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4 max-w-2xl">
            Built for the way fraud actually works
          </h2>
          <p className="text-white/40 text-lg max-w-xl">
            Designed around real attack vectors. Protection that adapts as fast as threats evolve.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-0">
          {features.map((f, i) => (
            <motion.div
              key={f.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className={`group relative flex gap-8 py-8 pr-0 lg:pr-8 ${i % 2 === 0 ? "lg:border-r" : ""}`}
              style={{
                borderTop: "1px solid rgba(255,255,255,0.06)",
                borderColor: "rgba(255,255,255,0.06)",
              }}
            >
              <div
                className="absolute top-0 left-0 w-0 h-px transition-all duration-500 group-hover:w-full"
                style={{ background: "linear-gradient(90deg, #5D5FEF, #48C6EF)" }}
              />

              <div className="flex-shrink-0 pt-0.5">
                <span
                  className="text-xs font-mono font-semibold tabular-nums"
                  style={{ color: "rgba(93,95,239,0.6)" }}
                >
                  {f.num}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-white font-semibold text-base leading-snug">{f.title}</h3>
                  <div className="flex-shrink-0 text-right">
                    <div
                      className="text-xl font-bold tabular-nums leading-none"
                      style={{ background: "linear-gradient(135deg, #5D5FEF, #48C6EF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
                    >
                      {f.stat}
                    </div>
                    <div className="text-[10px] text-white/25 mt-0.5 uppercase tracking-wider whitespace-nowrap">{f.statLabel}</div>
                  </div>
                </div>
                <p className="text-white/45 text-sm leading-relaxed">{f.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-0 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-white/30 text-sm">
            All capabilities are active by default. No feature gating. No upsell tiers.
          </p>
          <a
            href="/signup"
            className="text-sm font-semibold text-white/60 hover:text-white transition-colors duration-200 flex items-center gap-1.5 group"
          >
            See full capability list
            <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
