import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden p-12 lg:p-20 text-center"
          style={{ background: "linear-gradient(135deg, rgba(93,95,239,0.2), rgba(64,99,189,0.25), rgba(72,198,239,0.15))", border: "1px solid rgba(93,95,239,0.25)" }}
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full blur-[100px] opacity-30"
              style={{ background: "radial-gradient(circle, #5D5FEF, transparent)" }} />
            <div className="absolute bottom-0 right-1/4 w-60 h-60 rounded-full blur-[80px] opacity-20"
              style={{ background: "radial-gradient(circle, #48C6EF, transparent)" }} />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-6xl font-bold text-white tracking-tight mb-5">
              Start trading in minutes
            </h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto mb-10">
              Join over 2 million traders who chose Cryptex for speed, security, and simplicity. Your first trade is waiting.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.a
                href="#"
                data-testid="cta-create-account"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-semibold text-sm"
                style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)", boxShadow: "0 0 40px rgba(93,95,239,0.4)" }}
              >
                Create Free Account
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="#"
                data-testid="cta-view-demo"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white/80 font-semibold text-sm"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}
              >
                See a Demo
              </motion.a>
            </div>
            <p className="text-white/30 text-sm mt-6">No credit card required. Free to start.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
