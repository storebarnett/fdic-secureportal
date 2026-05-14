import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How quickly does SecureShield detect a suspicious transaction?",
    a: "Our engine scores every transaction in under 300 milliseconds. For high-severity flags — like large outbound wires matching known fraud patterns — a human analyst reviews the alert within 90 seconds and can initiate a cancellation request on your behalf.",
  },
  {
    q: "What payment channels does the platform monitor?",
    a: "SecureShield monitors ACH (same-day and standard), wire transfers, debit and credit card networks, Zelle, and digital payment processors. All channels are visible from a single unified dashboard with per-channel risk policies.",
  },
  {
    q: "How does SecureShield handle FDIC compliance requirements?",
    a: "The platform is built around FDIC Part 364, the Bank Secrecy Act, Regulation E, and FFIEC fraud guidance. Automated SAR and CTR filing, examination-ready documentation, and continuous compliance monitoring are all included with every plan.",
  },
  {
    q: "Can I cancel a transaction directly from SecureShield?",
    a: "Yes. For ACH transactions before cutoff, you can initiate a cancellation or return directly through the platform or our API. For wires, we send a cancellation request to the correspondent bank immediately. Card holds can be placed in real time via your issuer integration.",
  },
  {
    q: "How does the duplicate transaction detection work?",
    a: "Our duplicate detection engine compares every incoming transaction against a rolling 72-hour window using amount, account number, routing number, and transaction type. It catches same-day, next-day, and cross-channel duplicates that rules-based systems typically miss.",
  },
  {
    q: "What does integration with our core banking system look like?",
    a: "We have pre-built connectors for Jack Henry, Fiserv, FIS, and Temenos. For other cores, our REST API integrates in days. Most institutions are fully live within a week of signing.",
  },
  {
    q: "Is customer data stored on the SecureShield platform?",
    a: "Transaction metadata is processed and retained for the compliance period required by federal regulation. All data is encrypted at rest (AES-256) and in transit (TLS 1.3), stored in US-based SSAE 18 certified data centers, and never shared with third parties.",
  },
  {
    q: "What happens during a false positive — a legitimate transaction flagged as suspicious?",
    a: "You receive an alert with a full explanation of the risk factors. You can approve the transaction with a single click, which also feeds the model to reduce similar false positives in the future. Our false positive rate is below 0.02% across all monitored institutions.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="border-b border-white/5 last:border-0"
    >
      <button
        className="w-full py-5 flex items-center justify-between text-left gap-4 group"
        onClick={() => setOpen(!open)}
      >
        <span className="text-white font-medium group-hover:text-white/80 transition-colors">{q}</span>
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-200"
          style={{ background: open ? "rgba(93,95,239,0.15)" : "rgba(255,255,255,0.05)" }}
        >
          <ChevronDown
            className="w-4 h-4 text-white/50 transition-transform duration-300"
            style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
          />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-white/55 text-sm leading-relaxed pr-10">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6"
              style={{ background: "rgba(93,95,239,0.1)", border: "1px solid rgba(93,95,239,0.2)", color: "#8B8EF8" }}>
              FAQ
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5 leading-tight">
              Questions we hear from compliance teams
            </h2>
            <p className="text-white/50 leading-relaxed mb-8">
              If your question isn't covered here, our security specialists are available 24/7 and typically respond within 3 minutes.
            </p>
            <a
              href="/signup"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5D5FEF] hover:text-[#48C6EF] transition-colors"
            >
              Contact Security Team
            </a>
          </motion.div>

          <div className="rounded-3xl overflow-hidden" style={{ background: "rgba(15,23,42,0.4)", border: "1px solid rgba(255,255,255,0.07)", padding: "8px 24px" }}>
            {faqs.map((item, i) => (
              <FAQItem key={item.q} q={item.q} a={item.a} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
