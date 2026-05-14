import { motion } from "framer-motion";
import { Check, TrendingDown, Lock, Layers } from "lucide-react";

function MonitoringCard() {
  const events = [
    { label: "ACH debit — $12,400", status: "Cleared", color: "#34d399" },
    { label: "Wire — $340,000", status: "Under Review", color: "#fbbf24" },
    { label: "Card — $5,200", status: "Flagged", color: "#f43f5e" },
    { label: "ACH credit — $8,100", status: "Cleared", color: "#34d399" },
  ];

  return (
    <div className="rounded-3xl p-5" style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xs text-white/40 mb-0.5">Transaction Monitor</div>
          <div className="text-2xl font-bold text-white">4 Pending</div>
        </div>
        <div className="flex items-center gap-1 text-emerald-400 text-sm font-semibold">
          <TrendingDown className="w-4 h-4" />
          −94% Risk
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {events.map((e, i) => (
          <div key={i} className="flex items-center justify-between p-2.5 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }}>
            <span className="text-xs text-white/60">{e.label}</span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: `${e.color}15`, color: e.color }}>
              {e.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ComplianceCard() {
  return (
    <div className="rounded-3xl p-5" style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}>
      <div className="flex items-center gap-3 mb-5">
        <img src="/fdic-icon.webp" alt="FDIC" className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
        <div>
          <div className="text-sm font-semibold text-white">Compliance Status</div>
          <div className="text-xs text-emerald-400">Fully certified</div>
        </div>
      </div>
      {[
        { label: "FDIC Part 364 Compliance", status: "Certified" },
        { label: "BSA/AML Controls", status: "Active" },
        { label: "Reg E Coverage", status: "Full" },
        { label: "SAR Filing", status: "Automated" },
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

function ChannelsCard() {
  return (
    <div className="rounded-3xl p-5" style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "rgba(72,198,239,0.15)" }}>
          <Layers className="w-5 h-5 text-[#48C6EF]" />
        </div>
        <div>
          <div className="text-sm font-semibold text-white">Protected Channels</div>
          <div className="text-xs text-white/40">4 networks secured</div>
        </div>
      </div>
      {[
        { name: "ACH Network", volume: "$4.2B monitored", color: "#5D5FEF" },
        { name: "Card Networks", volume: "$1.8B monitored", color: "#48C6EF" },
        { name: "Wire Transfers", volume: "$840M monitored", color: "#4063BD" },
        { name: "Digital Payments", volume: "$310M monitored", color: "#8B8EF8" },
      ].map((w) => (
        <div key={w.name} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
          <div className="flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full" style={{ background: w.color }} />
            <span className="text-sm text-white/70">{w.name}</span>
          </div>
          <span className="text-xs text-white/40">{w.volume}</span>
        </div>
      ))}
    </div>
  );
}

const benefits = [
  {
    tag: "Transaction Intelligence",
    heading: "See every suspicious move before it clears",
    body: "Live transaction monitoring across all payment channels gives your security team a complete, real-time view of institutional fund flows — with automatic risk scoring on every transfer.",
    bullets: ["Live feed across ACH, wire, card, and digital", "Behavioral risk scoring per transaction", "Customizable alert thresholds by channel"],
    visual: <MonitoringCard />,
    reversed: false,
  },
  {
    tag: "Regulatory Compliance",
    heading: "FDIC-certified protection, automatically maintained",
    body: "SecureShield was built to meet every FDIC examination standard. Automated SAR filing, BSA/AML controls, and Reg E coverage keep you compliant without the manual overhead.",
    bullets: ["Automated SAR and CTR filing", "BSA/AML workflow integration", "FDIC Part 364 examination readiness"],
    visual: <ComplianceCard />,
    reversed: true,
  },
  {
    tag: "Omni-Channel Coverage",
    heading: "One platform protects every payment channel",
    body: "Whether threats come through ACH, card networks, wire transfers, or digital payment processors — SecureShield monitors them all from a single unified dashboard.",
    bullets: ["Unified cross-channel risk view", "Per-channel policy customization", "Consolidated audit trails for examiners"],
    visual: <ChannelsCard />,
    reversed: false,
  },
];

export default function Benefits() {
  return (
    <section className="py-12 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10 lg:gap-24">
        {benefits.map((b, i) => (
          <motion.div
            key={b.tag}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className={`grid lg:grid-cols-2 gap-6 lg:gap-20 items-center ${b.reversed ? "lg:[&>*:first-child]:order-2" : ""}`}
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4 lg:mb-6"
                style={{ background: "rgba(93,95,239,0.1)", border: "1px solid rgba(93,95,239,0.2)", color: "#8B8EF8" }}>
                {b.tag}
              </div>
              <h2 className="text-2xl lg:text-4xl font-bold text-white tracking-tight mb-3 lg:mb-5 leading-tight">
                {b.heading}
              </h2>
              <p className="text-white/55 leading-relaxed mb-5 lg:mb-8 text-sm lg:text-base">{b.body}</p>
              <ul className="flex flex-col gap-2 lg:gap-3">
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
            <div className="hidden lg:flex flex-col gap-4">
              {b.visual}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
