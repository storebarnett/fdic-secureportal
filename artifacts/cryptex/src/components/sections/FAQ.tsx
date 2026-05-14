import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long does it take for my crypto to arrive?",
    a: "Most transactions confirm within 30–90 seconds. Bitcoin can occasionally take up to 10 minutes depending on network congestion. We show you a live status tracker from the moment you confirm.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept Visa and Mastercard credit and debit cards, bank transfers, Apple Pay, Google Pay, PayPal, and several other regional payment methods. Available options may vary by country.",
  },
  {
    q: "Is my money safe on Cryptex?",
    a: "Yes. 98% of customer funds are held in cold storage, completely offline. We use multi-signature authorization for all withdrawals over $10,000. Our infrastructure is SOC 2 Type II certified and audited quarterly.",
  },
  {
    q: "What fees do you charge?",
    a: "Our fee structure is simple and fully disclosed before any transaction. We charge a flat platform fee of 1.5% per order, plus any applicable network fees. There are no hidden spreads, no subscription costs, and no withdrawal fees.",
  },
  {
    q: "Do I need to verify my identity?",
    a: "Basic verification is required to comply with financial regulations. Most verifications complete in under 2 minutes. For smaller purchase amounts, a simplified check is available with just your email.",
  },
  {
    q: "Can I use Cryptex from anywhere in the world?",
    a: "Cryptex is available in 130+ countries. Some features and payment methods may be restricted based on local regulations. We clearly indicate which services are available in your region during signup.",
  },
  {
    q: "What happens if I send crypto to the wrong address?",
    a: "Blockchain transactions are irreversible, so it's important to double-check wallet addresses before confirming. We validate address formats in real-time and will warn you if an address looks suspicious.",
  },
  {
    q: "Does Cryptex have a mobile app?",
    a: "Yes — our mobile app is available on iOS and Android. It includes everything from the web platform: trading, multi-wallet management, price alerts, and biometric login. Download links are on our homepage.",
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
        data-testid={`faq-item-${index}`}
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
              Questions we get every day
            </h2>
            <p className="text-white/50 leading-relaxed mb-8">
              If your question isn't here, our support team is online 24/7 and typically responds within 3 minutes.
            </p>
            <a
              href="#"
              data-testid="faq-contact-link"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5D5FEF] hover:text-[#48C6EF] transition-colors"
            >
              Contact Support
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
