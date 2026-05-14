import { motion } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    name: "Robert Callahan",
    role: "Chief Risk Officer, Midwest Community Bank",
    quote: "SecureShield caught a $340,000 fraudulent wire in 0.4 seconds — before our core system even processed it. That one alert paid for three years of the platform.",
    initials: "RC",
    color: "#5D5FEF",
  },
  {
    name: "Diana Torres",
    role: "VP of Compliance, Atlantic Federal Credit Union",
    quote: "The automated SAR filing alone reduced our compliance overhead by 60%. FDIC examiners have commented on our documentation quality — it's SecureShield generating those reports.",
    initials: "DT",
    color: "#48C6EF",
  },
  {
    name: "Marcus Webb",
    role: "Head of Fraud Operations, Pacific Trust Bank",
    quote: "We evaluated six fraud platforms. SecureShield was the only one with native ACH duplicate detection that actually worked across same-day and next-day settlement windows.",
    initials: "MW",
    color: "#4063BD",
  },
  {
    name: "Priya Nair",
    role: "IT Security Director, Summit Savings",
    quote: "The API integration with our Jack Henry core was done in two days. Our team was flagging suspicious transactions on Monday. That's not the typical vendor experience.",
    initials: "PN",
    color: "#5D5FEF",
  },
  {
    name: "James Holloway",
    role: "EVP of Operations, Heritage National Bank",
    quote: "Our card fraud losses dropped 89% in the first quarter after deployment. The anomaly detection caught patterns our previous vendor had never flagged.",
    initials: "JH",
    color: "#48C6EF",
  },
  {
    name: "Sandra Kim",
    role: "BSA Officer, Riverside Community Bank",
    quote: "BSA examination prep used to take six weeks. SecureShield generates audit-ready documentation on demand. Our last examination was the cleanest in the bank's history.",
    initials: "SK",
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
            Client Results
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5">
            What banking professionals are saying
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Over 4,800 financial institutions rely on SecureShield. Here are some of them.
          </p>
        </motion.div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-4"
        style={{ scrollbarWidth: "none", paddingLeft: "calc((100vw - 80rem) / 2 + 1.5rem)", paddingRight: "1.5rem" }}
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
