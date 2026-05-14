import { motion } from "framer-motion";

const partners = [
  "Visa", "Mastercard", "Binance", "Coinbase", "Chainlink", "Ledger", "MetaMask", "Uniswap",
];

export default function TrustIndicators() {
  return (
    <section className="py-12 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-medium text-white/30 uppercase tracking-widest mb-8">
          Trusted and integrated with
        </p>
        <div className="flex gap-12 items-center justify-center flex-wrap">
          {partners.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="text-white/25 hover:text-white/60 transition-colors duration-300 font-semibold text-sm tracking-wide"
            >
              {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
