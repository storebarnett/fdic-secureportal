import { motion } from "framer-motion";
import { Shield, AlertTriangle, Eye, Ban, Activity, Clock } from "lucide-react";

const features = [
  {
    icon: AlertTriangle,
    title: "Real-time Fraud Alerts",
    description: "Suspicious payment activity is flagged the moment it occurs. Our models analyze every transaction in under 300 milliseconds with no false positives.",
    color: "#5D5FEF",
  },
  {
    icon: Eye,
    title: "Transaction Monitoring",
    description: "Continuous surveillance across ACH, wire, card, and digital payment channels. No transfer moves without passing through our 300+ threat signature library.",
    color: "#48C6EF",
  },
  {
    icon: Shield,
    title: "FDIC-Grade Security",
    description: "Every protection layer meets or exceeds FDIC examination standards. Your institution remains compliant without lifting a finger.",
    color: "#4063BD",
  },
  {
    icon: Ban,
    title: "Instant Payment Cancellation",
    description: "Flag a suspicious transaction and cancel it before it clears. Our API integrates directly with your core banking system for zero-latency intervention.",
    color: "#5D5FEF",
  },
  {
    icon: Clock,
    title: "24/7 Security Operations",
    description: "Our fraud analysts work around the clock. When a high-severity threat is detected, a human reviews it within 90 seconds — not the next business day.",
    color: "#48C6EF",
  },
  {
    icon: Activity,
    title: "Anomaly Detection Engine",
    description: "Machine learning models trained on decades of FDIC fraud data identify behavioral anomalies that rule-based systems routinely miss.",
    color: "#4063BD",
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
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
            style={{ background: "rgba(93,95,239,0.1)", border: "1px solid rgba(93,95,239,0.2)", color: "#8B8EF8" }}>
            Why FDIC SecureShield
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5">
            Built for the way fraud actually works
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Every feature is designed around real attack vectors — not hypothetical threats. Protection that adapts as fast as the criminals do.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="rounded-3xl p-7 group cursor-default"
                style={{
                  background: "rgba(15, 23, 42, 0.5)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  backdropFilter: "blur(10px)",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.12)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 60px rgba(0,0,0,0.3), 0 0 30px ${f.color}15`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: `${f.color}18` }}>
                  <Icon className="w-5 h-5" style={{ color: f.color }} />
                </div>
                <h3 className="text-white font-semibold text-lg mb-3">{f.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{f.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
