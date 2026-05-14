import { motion } from "framer-motion";
import { Zap, Shield, Globe, DollarSign, Clock, Wallet } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Instant Transactions",
    description: "Trades settle in seconds. Your crypto arrives before you finish your coffee — no delays, no waiting periods.",
    color: "#5D5FEF",
  },
  {
    icon: Globe,
    title: "300+ Digital Assets",
    description: "From Bitcoin and Ethereum to emerging altcoins. Access the full spectrum of the crypto market in one place.",
    color: "#48C6EF",
  },
  {
    icon: Shield,
    title: "Bank-Grade Security",
    description: "Multi-layer encryption, cold storage, and 24/7 monitoring. Your assets are protected by institutional-grade infrastructure.",
    color: "#4063BD",
  },
  {
    icon: DollarSign,
    title: "Zero Hidden Fees",
    description: "The price you see is the price you pay. Transparent fee structure with no surprise deductions or fine print.",
    color: "#5D5FEF",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Our team never sleeps — because the market doesn't either. Real humans, real answers, around the clock.",
    color: "#48C6EF",
  },
  {
    icon: Wallet,
    title: "Multi-Currency Wallets",
    description: "Manage all your digital assets from a single unified wallet. Organize, track, and move funds effortlessly.",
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
            Why Cryptex
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5">
            Built for the way you trade
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Every feature is designed to eliminate friction and give you an edge — whether you are buying your first coin or managing a portfolio.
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
