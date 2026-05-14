import { motion } from "framer-motion";
import { Check, TrendingUp, Lock, Layers } from "lucide-react";

function AnalyticsCard() {
  const bars = [40, 65, 50, 80, 60, 90, 75];
  return (
    <div className="rounded-3xl p-5" style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xs text-white/40 mb-0.5">Portfolio Value</div>
          <div className="text-2xl font-bold text-white">$48,291</div>
        </div>
        <div className="flex items-center gap-1 text-emerald-400 text-sm font-semibold">
          <TrendingUp className="w-4 h-4" />
          +12.4%
        </div>
      </div>
      <div className="flex items-end gap-1.5 h-16">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm"
            style={{
              height: `${h}%`,
              background: i === bars.length - 1
                ? "linear-gradient(180deg, #5D5FEF, #48C6EF)"
                : "rgba(93,95,239,0.3)",
            }}
          />
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-white/5 flex gap-4">
        {[{ label: "BTC", val: "42%" }, { label: "ETH", val: "28%" }, { label: "Other", val: "30%" }].map((a) => (
          <div key={a.label}>
            <div className="text-xs text-white/40">{a.label}</div>
            <div className="text-sm font-semibold text-white">{a.val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SecurityCard() {
  return (
    <div className="rounded-3xl p-5" style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "rgba(93,95,239,0.15)" }}>
          <Lock className="w-5 h-5 text-[#5D5FEF]" />
        </div>
        <div>
          <div className="text-sm font-semibold text-white">Security Status</div>
          <div className="text-xs text-emerald-400">All systems protected</div>
        </div>
      </div>
      {[
        { label: "2FA Authentication", status: "Active" },
        { label: "Cold Storage", status: "Enabled" },
        { label: "SSL Encryption", status: "256-bit" },
        { label: "KYC Verified", status: "Approved" },
      ].map((item) => (
        <div key={item.label} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
          <span className="text-sm text-white/60">{item.label}</span>
          <span className="text-xs font-medium text-emerald-400 px-2.5 py-1 rounded-full" style={{ background: "rgba(52,211,153,0.1)" }}>
            {item.status}
          </span>
        </div>
      ))}
    </div>
  );
}

function LayersCard() {
  return (
    <div className="rounded-3xl p-5" style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "rgba(72,198,239,0.15)" }}>
          <Layers className="w-5 h-5 text-[#48C6EF]" />
        </div>
        <div>
          <div className="text-sm font-semibold text-white">Multi-Wallet</div>
          <div className="text-xs text-white/40">3 wallets connected</div>
        </div>
      </div>
      {[
        { name: "Main Portfolio", balance: "$48,291", color: "#5D5FEF" },
        { name: "DeFi Wallet", balance: "$12,040", color: "#48C6EF" },
        { name: "Savings", balance: "$5,200", color: "#4063BD" },
      ].map((w) => (
        <div key={w.name} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
          <div className="flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full" style={{ background: w.color }} />
            <span className="text-sm text-white/70">{w.name}</span>
          </div>
          <span className="text-sm font-semibold text-white">{w.balance}</span>
        </div>
      ))}
    </div>
  );
}

const benefits = [
  {
    tag: "Real-time Analytics",
    heading: "See every move the market makes",
    body: "Live portfolio tracking, price alerts, and performance insights that give you a complete picture of your holdings — updated the moment anything changes.",
    bullets: ["Live price feeds across 300+ assets", "Portfolio performance attribution", "Customizable alerts and thresholds"],
    visual: <AnalyticsCard />,
    reversed: false,
  },
  {
    tag: "Institutional Security",
    heading: "Your assets are safer here than anywhere",
    body: "Cryptex was built with the same security standards used by the world's largest financial institutions. Cold storage, multi-signature wallets, and real-time threat detection.",
    bullets: ["98% assets in cold storage", "Multi-signature authorization", "SOC 2 Type II certified infrastructure"],
    visual: <SecurityCard />,
    reversed: true,
  },
  {
    tag: "Multi-Wallet Support",
    heading: "One platform, every wallet you need",
    body: "Manage multiple wallets from a single dashboard. Separate your trading, savings, and DeFi activities cleanly — with unified reporting across all of them.",
    bullets: ["Unlimited wallet creation", "Cross-wallet analytics", "Easy fund transfers between wallets"],
    visual: <LayersCard />,
    reversed: false,
  },
];

export default function Benefits() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-24">
        {benefits.map((b, i) => (
          <motion.div
            key={b.tag}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${b.reversed ? "lg:[&>*:first-child]:order-2" : ""}`}
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6"
                style={{ background: "rgba(93,95,239,0.1)", border: "1px solid rgba(93,95,239,0.2)", color: "#8B8EF8" }}>
                {b.tag}
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-5 leading-tight">
                {b.heading}
              </h2>
              <p className="text-white/55 leading-relaxed mb-8">{b.body}</p>
              <ul className="flex flex-col gap-3">
                {b.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm text-white/70">
                    <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                      style={{ background: "rgba(93,95,239,0.15)" }}>
                      <Check className="w-3 h-3 text-[#5D5FEF]" />
                    </div>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              {b.visual}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
