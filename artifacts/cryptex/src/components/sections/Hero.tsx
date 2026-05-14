import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { ArrowRight, Shield, Zap, TrendingUp, ChevronUp, ChevronDown } from "lucide-react";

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

function MiniChart() {
  const points = [30, 55, 40, 70, 58, 85, 72, 92];
  const max = Math.max(...points);
  const min = Math.min(...points);
  const normalize = (v: number) => ((v - min) / (max - min)) * 60;
  const path = points
    .map((p, i) => `${(i / (points.length - 1)) * 200},${60 - normalize(p)}`)
    .join(" L ");

  return (
    <svg width="200" height="64" viewBox="0 0 200 64" fill="none">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5D5FEF" />
          <stop offset="100%" stopColor="#48C6EF" />
        </linearGradient>
        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5D5FEF" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#5D5FEF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`M ${path} L 200,64 L 0,64 Z`}
        fill="url(#chartFill)"
      />
      <path
        d={`M ${path}`}
        stroke="url(#chartGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function FloatingBuyCard() {
  return (
    <motion.div
      variants={floatAnim}
      initial="initial"
      animate="animate"
      className="rounded-3xl p-5 w-72"
      style={{
        background: "rgba(15, 23, 42, 0.85)",
        backdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 25px 60px rgba(0,0,0,0.5), 0 0 40px rgba(93,95,239,0.12)",
      }}
    >
      <div className="text-xs font-medium text-white/40 mb-3 uppercase tracking-wider">Quick Buy</div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-2xl font-bold text-white">$2,400.00</div>
          <div className="text-xs text-white/50 mt-0.5">≈ 0.0612 BTC</div>
        </div>
        <div className="flex flex-col gap-1 items-end">
          <div className="flex items-center gap-1 text-emerald-400 text-sm font-medium">
            <ChevronUp className="w-3.5 h-3.5" />
            <span>+4.21%</span>
          </div>
          <div className="text-xs text-white/40">24h</div>
        </div>
      </div>
      <MiniChart />
      <div className="mt-4 rounded-2xl py-3 text-center text-sm font-semibold text-white cursor-pointer transition-all duration-200 hover:scale-[1.02]"
        style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)" }}>
        Buy Now
      </div>
    </motion.div>
  );
}

function FloatingTokenCard() {
  const tokens = [
    { symbol: "BTC", name: "Bitcoin", price: "$39,241", change: "+2.4%", up: true },
    { symbol: "ETH", name: "Ethereum", price: "$2,681", change: "+1.8%", up: true },
    { symbol: "SOL", name: "Solana", price: "$98.40", change: "-0.9%", up: false },
  ];

  return (
    <motion.div
      variants={floatAnim2}
      initial="initial"
      animate="animate"
      className="rounded-3xl p-4 w-64"
      style={{
        background: "rgba(15, 23, 42, 0.85)",
        backdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
      }}
    >
      <div className="text-xs font-medium text-white/40 mb-3 uppercase tracking-wider">Live Prices</div>
      <div className="flex flex-col gap-3">
        {tokens.map((t) => (
          <div key={t.symbol} className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ background: "linear-gradient(135deg, rgba(93,95,239,0.5), rgba(72,198,239,0.5))" }}>
                {t.symbol[0]}
              </div>
              <div>
                <div className="text-sm font-medium text-white">{t.symbol}</div>
                <div className="text-xs text-white/40">{t.name}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-white">{t.price}</div>
              <div className={`text-xs font-medium ${t.up ? "text-emerald-400" : "text-rose-400"}`}>{t.change}</div>
            </div>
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
        <TrendingUp className="w-4 h-4 text-[#48C6EF]" />
      </div>
      <div>
        <div className="text-xs text-white/40">Volume 24h</div>
        <div className="text-sm font-bold text-white">$4.2B+</div>
      </div>
    </motion.div>
  );
}

const trustBadges = [
  { icon: Shield, label: "Bank-grade Security" },
  { icon: Zap, label: "Instant Settlement" },
  { icon: TrendingUp, label: "300+ Assets" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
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

      <div className="max-w-7xl mx-auto px-6 w-full py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8"
              style={{
                background: "rgba(93,95,239,0.1)",
                border: "1px solid rgba(93,95,239,0.25)",
                color: "#8B8EF8",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#48C6EF] animate-pulse" />
              Trusted by 2M+ traders worldwide
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
              The fastest way to{" "}
              <span style={{ background: "linear-gradient(135deg, #5D5FEF, #48C6EF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                buy crypto
              </span>
            </h1>

            <p className="text-lg text-white/60 leading-relaxed mb-10 max-w-lg">
              Instant purchases, transparent fees, and bank-grade security. Trade 300+ digital assets with confidence — from your first dollar to your millionth.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <motion.a
                href="#"
                data-testid="hero-cta-primary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-semibold text-sm"
                style={{
                  background: "linear-gradient(135deg, #5D5FEF, #4063BD)",
                  boxShadow: "0 0 30px rgba(93,95,239,0.4)",
                }}
              >
                Start Trading
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="#"
                data-testid="hero-cta-secondary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white/80 font-semibold text-sm border border-white/10 hover:border-white/20 hover:text-white transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                View Markets
              </motion.a>
            </div>

            <div className="flex flex-wrap gap-6">
              {trustBadges.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-white/50">
                  <Icon className="w-4 h-4 text-[#5D5FEF]" />
                  <span>{label}</span>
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
                <FloatingBuyCard />
              </div>
              <div className="absolute bottom-16 left-0">
                <FloatingTokenCard />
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
