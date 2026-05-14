import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="py-10 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden px-6 py-10 sm:p-12 lg:p-20 text-center"
          style={{ background: "linear-gradient(135deg, rgba(93,95,239,0.2), rgba(64,99,189,0.25), rgba(72,198,239,0.15))", border: "1px solid rgba(93,95,239,0.25)" }}
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full blur-[100px] opacity-30"
              style={{ background: "radial-gradient(circle, #5D5FEF, transparent)" }} />
            <div className="absolute bottom-0 right-1/4 w-60 h-60 rounded-full blur-[80px] opacity-20"
              style={{ background: "radial-gradient(circle, #48C6EF, transparent)" }} />
          </div>
          <div className="relative z-10">
            <div className="flex justify-center mb-5 lg:mb-8">
              <img
                src="/fdic-bluebackground.webp"
                alt="FDIC Federal Deposit Insurance Corporation"
                className="h-14 lg:h-20 object-contain rounded-2xl"
                style={{ boxShadow: "0 0 40px rgba(93,95,239,0.25)" }}
              />
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-6xl font-bold text-white tracking-tight mb-3 lg:mb-5">
              Start protecting your institution today
            </h2>
            <p className="text-sm lg:text-xl text-white/60 max-w-2xl mx-auto mb-7 lg:mb-10 hidden sm:block">
              Join over 4,800 FDIC-insured institutions that trust SecureShield for real-time fraud detection, compliance automation, and transaction security.
            </p>
            <p className="text-sm text-white/50 max-w-xs mx-auto mb-7 sm:hidden">
              Join 4,800+ FDIC-insured institutions. Set up in under a week.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <motion.a
                href="/signup"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-white font-semibold text-sm"
                style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)", boxShadow: "0 0 40px rgba(93,95,239,0.4)" }}
              >
                Request a Demo
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="/signup"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-white/80 font-semibold text-sm"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}
              >
                View Security Docs
              </motion.a>
            </div>
            <p className="text-white/30 text-xs mt-5">No commitment required. FDIC-compliant setup in under a week.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
