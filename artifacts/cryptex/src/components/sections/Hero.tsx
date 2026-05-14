import { motion } from "framer-motion";
import { ArrowRight, Shield, AlertTriangle, Activity, ChevronUp } from "lucide-react";

const floatAnim = {
  initial: { y: 0 },
  animate: {
    y: [-8, 8, -8],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
  },
};

const floatAnim2 = {
  initial: { y: 0 },
  animate: {
    y: [6, -6, 6],
    transition: { duration: 7, repeat: Infinity, ease: "easeInOut" },
  },
};

function FloatingAlertCard() {
  const alerts = [
    { label: "Duplicate ACH Detected", time: "0.3s ago", color: "#f43f5e" },
    { label: "Card Verification Passed", time: "1.1s ago", color: "#34d399" },
    { label: "Suspicious Wire Flagged", time: "2.4s ago", color: "#f43f5e" },
  ];

  return (
    <motion.div
      variants={floatAnim}
      initial="initial"
      animate="animate"
      className="rounded-3xl p-5 w-[300px]"
      style={{
        background: "rgba(15, 23, 42, 0.85)",
        backdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 25px 60px rgba(0,0,0,0.5), 0 0 40px rgba(93,95,239,0.12)",
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="text-xs font-medium text-white/40 uppercase tracking-wider">Live Alerts</div>
        <span className="flex items-center gap-1.5 text-xs text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Active
        </span>
      </div>
      <div className="flex flex-col gap-3">
        {alerts.map((a, i) => (
          <div key={i} className="flex items-center justify-between p-3 rounded-2xl" style={{ background: "rgba(255,255,255,0.04)" }}>
            <div className="flex items-center gap-2.5">
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: a.color }} />
              <span className="text-xs font-medium text-white/80">{a.label}</span>
            </div>
            <span className="text-[10px] text-white/30 flex-shrink-0">{a.time}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function FloatingStatusCard() {
  const items = [
    { label: "ACH Monitoring", status: "Protected" },
    { label: "Card Networks", status: "Verified" },
    { label: "Wire Transfers", status: "Secured" },
    { label: "Fraud Score", status: "0 Threats" },
  ];

  return (
    <motion.div
      variants={floatAnim2}
      initial="initial"
      animate="animate"
      className="rounded-3xl p-5 w-64"
      style={{
        background: "rgba(15, 23, 42, 0.85)",
        backdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
      }}
    >
      <div className="flex items-center gap-2.5 mb-4">
        <img src="/fdic-icon.webp" alt="FDIC" className="w-6 h-6 rounded-full object-cover" />
        <div className="text-xs font-medium text-white/60">FDIC SecureShield</div>
      </div>
      <div className="flex flex-col gap-2.5">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <span className="text-xs text-white/50">{item.label}</span>
            <span className="text-xs font-semibold text-emerald-400">{item.status}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function FloatingStatCard() {
  return (
    <motion.div
      animate={{ y: [4, -4, 4], transition: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
      className="rounded-2xl px-4 py-3 flex items-center gap-3"
      style={{
        background: "rgba(15, 23, 42, 0.9)",
        backdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 15px 40px rgba(0,0,0,0.4)",
      }}
    >
      <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(72,198,239,0.15)" }}>
        <ChevronUp className="w-4 h-4 text-[#48C6EF]" />
      </div>
      <div>
        <div className="text-xs text-white/40">Threats Blocked</div>
        <div className="text-sm font-bold text-white">$9.1B+</div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative flex items-center pt-28 lg:pt-24 overflow-hidden min-h-[90vh] lg:min-h-screen">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-[120px]"
          style={{ background: "radial-gradient(circle, #5D5FEF, transparent)" }} />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full opacity-15 blur-[100px]"
          style={{ background: "radial-gradient(circle, #48C6EF, transparent)" }} />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full opacity-10 blur-[80px]"
          style={{ background: "radial-gradient(circle, #4063BD, transparent)" }} />
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "50px 50px" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full py-10 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-4 lg:hidden"
              style={{ background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.2)" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-emerald-400">FDIC SecureShield · Live Protection</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-4 lg:mb-6">
              Secure suspicious{" "}
              <span style={{ background: "linear-gradient(135deg, #5D5FEF, #48C6EF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                transactions
              </span>{" "}
              instantly
            </h1>

            <p className="text-base lg:text-lg text-white/60 leading-relaxed mb-7 lg:mb-10 max-w-lg">
              Real-time ACH monitoring, card verification, and duplicate transaction detection. Stop fraud before it moves — with the authority of the FDIC behind every alert.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-8 lg:mb-12">
              <motion.a
                href="/signup"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-white font-semibold text-sm"
                style={{
                  background: "linear-gradient(135deg, #5D5FEF, #4063BD)",
                  boxShadow: "0 0 30px rgba(93,95,239,0.4)",
                }}
              >
                Start Protecting
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="/dashboard"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-white/80 font-semibold text-sm border border-white/10 hover:border-white/20 hover:text-white transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                View Dashboard
              </motion.a>
            </div>

            <div className="hidden lg:flex flex-wrap gap-6">
              {[
                { icon: Shield, label: "FDIC Insured" },
                { icon: AlertTriangle, label: "Real-time Fraud Alerts" },
                { icon: Activity, label: "300+ Threat Signatures" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-white/50">
                  <Icon className="w-4 h-4 text-[#5D5FEF]" />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="lg:hidden grid grid-cols-3 gap-3">
              {[
                { label: "FDIC Insured", sub: "Federally backed" },
                { label: "< 300ms", sub: "Detection speed" },
                { label: "$9.1B+", sub: "Fraud blocked" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl px-3 py-3 text-center"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="text-white text-sm font-bold">{stat.label}</div>
                  <div className="text-white/35 text-[10px] mt-0.5">{stat.sub}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full h-[520px]">
              <div className="absolute top-8 right-0">
                <FloatingAlertCard />
              </div>
              <div className="absolute bottom-16 left-0">
                <FloatingStatusCard />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <FloatingStatCard />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
