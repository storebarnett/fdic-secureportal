import { motion } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    name: "Marcus Chen",
    role: "Portfolio Manager",
    quote: "Cryptex is the only platform that doesn't make me nervous when I click buy. The speed and transparency are just different from everything else I've tried.",
    initials: "MC",
    color: "#5D5FEF",
  },
  {
    name: "Sophia Rivera",
    role: "DeFi Developer",
    quote: "I've used a dozen exchanges and nothing comes close to the UX here. The multi-wallet feature alone saves me an hour a week in reconciliation.",
    initials: "SR",
    color: "#48C6EF",
  },
  {
    name: "James Okafor",
    role: "Angel Investor",
    quote: "The fee structure is finally honest. No hidden spreads, no last-minute surprises. When I tell colleagues what I pay, they don't believe me.",
    initials: "JO",
    color: "#4063BD",
  },
  {
    name: "Yuki Tanaka",
    role: "Retail Trader",
    quote: "I was skeptical about moving away from Coinbase. Three months in, I haven't looked back. The mobile app is everything I wished Coinbase was.",
    initials: "YT",
    color: "#5D5FEF",
  },
  {
    name: "Lena Fischer",
    role: "Crypto Analyst",
    quote: "The analytics dashboard gives me the kind of depth I used to only get from Bloomberg terminals. Cryptex is punching well above its weight.",
    initials: "LF",
    color: "#48C6EF",
  },
  {
    name: "Arjun Sharma",
    role: "Tech Founder",
    quote: "Onboarded my whole team. Security compliance was seamless. The enterprise features are exactly what institutional adoption needs.",
    initials: "AS",
    color: "#4063BD",
  },
];

function TestimonialCard({ name, role, quote, initials, color }: typeof testimonials[0]) {
  return (
    <div
      className="flex-shrink-0 w-80 rounded-3xl p-7"
      style={{
        background: "rgba(15,23,42,0.7)",
        border: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)",
      }}
    >
      <p className="text-white/70 text-sm leading-relaxed mb-6">
        "{quote}"
      </p>
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
          style={{ background: `${color}30`, border: `1px solid ${color}40` }}
        >
          {initials}
        </div>
        <div>
          <div className="text-sm font-semibold text-white">{name}</div>
          <div className="text-xs text-white/40">{role}</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6"
            style={{ background: "rgba(93,95,239,0.1)", border: "1px solid rgba(93,95,239,0.2)", color: "#8B8EF8" }}>
            Testimonials
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5">
            What our traders are saying
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Over 2 million traders trust Cryptex with their assets. Here are a few of them.
          </p>
        </motion.div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-4 scrollbar-none"
        style={{ scrollbarWidth: "none", paddingLeft: "calc((100vw - 80rem) / 2 + 1.5rem)", paddingRight: "1.5rem" }}
        data-testid="testimonials-scroll"
      >
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.4 }}
          >
            <TestimonialCard {...t} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
