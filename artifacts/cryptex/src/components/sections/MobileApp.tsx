import { motion } from "framer-motion";
import { Smartphone, Star, Download } from "lucide-react";

function PhoneMockup() {
  const prices = [
    { sym: "BTC", val: "$39,241", chg: "+2.4%", up: true },
    { sym: "ETH", val: "$2,681", chg: "+1.8%", up: true },
    { sym: "SOL", val: "$98.40", chg: "-0.9%", up: false },
    { sym: "BNB", val: "$412", chg: "+0.6%", up: true },
  ];

  return (
    <div className="relative w-[260px] mx-auto">
      <div className="rounded-[44px] overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #0F172A, #030712)",
          border: "1.5px solid rgba(255,255,255,0.1)",
          boxShadow: "0 40px 100px rgba(0,0,0,0.6), 0 0 60px rgba(93,95,239,0.15), inset 0 1px 0 rgba(255,255,255,0.08)",
          padding: "10px",
        }}>
        <div className="rounded-[36px] overflow-hidden" style={{ background: "#030712" }}>
          <div className="flex justify-center pt-4 pb-2">
            <div className="w-20 h-5 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }} />
          </div>
          <div className="px-5 pb-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="text-xs text-white/40 mb-0.5">Total Balance</div>
                <div className="text-2xl font-bold text-white">$65,531</div>
                <div className="text-xs text-emerald-400 mt-0.5">+$842 today</div>
              </div>
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #5D5FEF, #48C6EF)" }}>
                <Smartphone className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="h-[1px] bg-white/5 mb-4" />
            <div className="text-xs font-medium text-white/40 mb-3 uppercase tracking-wider">Markets</div>
            <div className="flex flex-col gap-3">
              {prices.map((p) => (
                <div key={p.sym} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: "rgba(93,95,239,0.2)" }}>
                      {p.sym[0]}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">{p.sym}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-semibold text-white">{p.val}</div>
                    <div className={`text-xs ${p.up ? "text-emerald-400" : "text-rose-400"}`}>{p.chg}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl py-3 text-center text-xs font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)" }}>
              Trade Now
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MobileApp() {
  return (
    <section className="py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-3xl overflow-hidden relative" style={{ background: "rgba(15,23,42,0.6)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full blur-[120px] opacity-20"
              style={{ background: "radial-gradient(circle, #5D5FEF, transparent)" }} />
            <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full blur-[80px] opacity-15"
              style={{ background: "radial-gradient(circle, #48C6EF, transparent)" }} />
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center p-10 lg:p-16 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6"
                style={{ background: "rgba(93,95,239,0.1)", border: "1px solid rgba(93,95,239,0.2)", color: "#8B8EF8" }}>
                Mobile App
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5 leading-tight">
                Your entire portfolio in your pocket
              </h2>
              <p className="text-white/55 leading-relaxed mb-8">
                Track markets, execute trades, and manage wallets from anywhere. The Cryptex mobile app gives you everything the web platform has — plus biometric login and push alerts.
              </p>
              <div className="flex items-center gap-3 mb-8">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
                <span className="text-sm text-white/60 ml-1">4.9 · 50,000+ reviews</span>
              </div>
              <div className="flex flex-wrap gap-4">
                <motion.a
                  data-testid="app-store-button"
                  href="#"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-3 px-6 py-3.5 rounded-2xl"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}
                >
                  <Download className="w-4 h-4 text-white/60" />
                  <div>
                    <div className="text-xs text-white/40 leading-none">Download on the</div>
                    <div className="text-sm font-semibold text-white leading-tight mt-0.5">App Store</div>
                  </div>
                </motion.a>
                <motion.a
                  data-testid="play-store-button"
                  href="#"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-3 px-6 py-3.5 rounded-2xl"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}
                >
                  <Download className="w-4 h-4 text-white/60" />
                  <div>
                    <div className="text-xs text-white/40 leading-none">Get it on</div>
                    <div className="text-sm font-semibold text-white leading-tight mt-0.5">Google Play</div>
                  </div>
                </motion.a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <motion.div
                animate={{ y: [-6, 6, -6], transition: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
              >
                <PhoneMockup />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
