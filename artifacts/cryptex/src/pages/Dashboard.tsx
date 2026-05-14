import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Shield, Activity, AlertTriangle, CheckCircle, ArrowLeft, TrendingDown, Lock } from "lucide-react";

export default function Dashboard() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: "#030712" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full opacity-10 blur-[120px]"
          style={{ background: "radial-gradient(circle, #5D5FEF, transparent)" }} />
      </div>

      <header className="border-b border-white/5 px-8 py-4 flex items-center justify-between"
        style={{ background: "rgba(10,15,30,0.8)", backdropFilter: "blur(20px)" }}>
        <div className="flex items-center gap-3">
          <img src="/fdic-icon.webp" alt="FDIC" className="w-8 h-8 rounded-full object-cover" />
          <div>
            <div className="text-white font-bold text-base tracking-tight">FDIC SecureShield</div>
            <div className="text-white/35 text-[10px] uppercase tracking-widest">Dashboard</div>
          </div>
        </div>
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sm text-white/50 hover:text-white/80 transition-colors px-4 py-2 rounded-xl border border-white/10 hover:border-white/20"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to site
        </button>
      </header>

      <div className="max-w-6xl mx-auto px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "rgba(52,211,153,0.15)" }}>
              <CheckCircle className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">You're protected</h1>
              <p className="text-sm text-white/40">All systems are active and monitoring your transactions</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Transactions Today", value: "1,284", icon: Activity, color: "#5D5FEF", delta: "+12%" },
              { label: "Volume Monitored", value: "$4.2M", icon: Shield, color: "#48C6EF", delta: "Today" },
              { label: "Threats Blocked", value: "3", icon: AlertTriangle, color: "#f43f5e", delta: "−67% vs avg" },
              { label: "Risk Score", value: "LOW", icon: TrendingDown, color: "#34d399", delta: "All clear" },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="rounded-3xl p-5"
                  style={{ background: "rgba(15,23,42,0.7)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${s.color}18` }}>
                      <Icon className="w-4 h-4" style={{ color: s.color }} />
                    </div>
                    <span className="text-xs text-white/35">{s.delta}</span>
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">{s.value}</div>
                  <div className="text-xs text-white/40">{s.label}</div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="rounded-3xl p-8 flex flex-col items-center text-center"
            style={{ background: "rgba(15,23,42,0.5)", border: "1px solid rgba(255,255,255,0.07)" }}
          >
            <Lock className="w-10 h-10 text-[#5D5FEF] mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">Full dashboard coming soon</h2>
            <p className="text-white/45 text-sm max-w-md leading-relaxed">
              This is a preview of the FDIC SecureShield portal. The full operations dashboard — with real-time SOC monitoring, transaction controls, and compliance reporting — is under active development.
            </p>
            <motion.button
              onClick={() => navigate("/")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 px-6 py-3 rounded-2xl text-white text-sm font-semibold"
              style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)" }}
            >
              Back to homepage
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
