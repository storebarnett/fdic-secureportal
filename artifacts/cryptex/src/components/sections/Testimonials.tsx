import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Robert Callahan",
    role: "Chief Risk Officer",
    institution: "Midwest Community Bank",
    quote: "SecureShield caught a $340,000 fraudulent wire in 0.4 seconds — before our core system even processed it. That one alert paid for three years of the platform.",
  },
  {
    name: "Diana Torres",
    role: "VP of Compliance",
    institution: "Atlantic Federal Credit Union",
    quote: "The automated SAR filing alone reduced our compliance overhead by 60%. FDIC examiners have commented on our documentation quality — it's SecureShield generating those reports.",
  },
  {
    name: "Marcus Webb",
    role: "Head of Fraud Operations",
    institution: "Pacific Trust Bank",
    quote: "We evaluated six fraud platforms. SecureShield was the only one with native ACH duplicate detection that actually worked across same-day and next-day settlement windows.",
  },
  {
    name: "Priya Nair",
    role: "IT Security Director",
    institution: "Summit Savings",
    quote: "The API integration with our Jack Henry core was done in two days. Our team was flagging suspicious transactions on Monday. That's not the typical vendor experience.",
  },
  {
    name: "James Holloway",
    role: "EVP of Operations",
    institution: "Heritage National Bank",
    quote: "Card fraud losses dropped 89% in the first quarter after deployment. The anomaly detection caught patterns our previous vendor had never flagged in four years.",
  },
  {
    name: "Sandra Kim",
    role: "BSA Officer",
    institution: "Riverside Community Bank",
    quote: "BSA examination prep used to take six weeks. SecureShield generates audit-ready documentation on demand. Our last examination was the cleanest in the bank's history.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-12 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 lg:mb-16"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "1.5rem" }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-2 lg:mb-3">Client Results</p>
            <h2 className="text-3xl lg:text-5xl font-bold text-white tracking-tight">
              Trusted by banking<br className="hidden sm:block" /> professionals
            </h2>
          </div>
          <p className="text-white/40 text-sm max-w-xs sm:text-right leading-relaxed hidden sm:block">
            Over 4,800 FDIC-insured institutions rely on SecureShield for real-time fraud detection.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ background: "rgba(255,255,255,0.05)" }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className={`group relative p-6 lg:p-8 flex flex-col justify-between ${i >= 3 ? "hidden lg:flex" : ""}`}
              style={{ background: "#030712" }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: "rgba(93,95,239,0.03)" }}
              />

              <div className="relative">
                <div
                  className="text-4xl lg:text-5xl font-serif leading-none mb-4 lg:mb-5 select-none"
                  style={{ color: "rgba(93,95,239,0.25)", fontFamily: "Georgia, serif", lineHeight: 1 }}
                >
                  "
                </div>
                <p className="text-white/65 text-sm leading-relaxed">
                  {t.quote}
                </p>
              </div>

              <div className="relative mt-5 lg:mt-8 pt-4 lg:pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <p className="text-white text-sm font-semibold">{t.name}</p>
                <p className="text-white/35 text-xs mt-0.5">{t.role} · {t.institution}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="lg:hidden mt-5 text-center">
          <p className="text-white/25 text-xs">+ 3 more from our 4,800+ protected institutions</p>
        </div>

      </div>
    </section>
  );
}
