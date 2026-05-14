import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function GovBanner() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60]" style={{ background: "#1b1f2e", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 py-1.5 text-left w-full group"
          aria-expanded={open}
        >
          <span className="text-base leading-none" aria-hidden="true">🇺🇸</span>
          <span className="text-[11px] text-white/60 font-medium hidden xs:inline sm:inline">
            An official website of the United States government
          </span>
          <span className="text-[11px] text-white/60 font-medium xs:hidden sm:hidden">Official U.S. Gov site</span>
          <span className="flex items-center gap-0.5 text-[11px] text-[#48C6EF] font-medium ml-0.5 underline underline-offset-2 decoration-dotted group-hover:text-[#7dd3fc] transition-colors">
            Here's how you know
            <ChevronDown
              className="w-3 h-3 transition-transform duration-200 mt-px"
              style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
          >
            <div
              className="max-w-7xl mx-auto px-4 sm:px-6 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: "rgba(93,95,239,0.15)", border: "1px solid rgba(93,95,239,0.25)" }}
                >
                  <span className="text-base">🏛️</span>
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-white/90 mb-0.5">
                    The .replit.app means it's official.
                  </p>
                  <p className="text-[11px] text-white/50 leading-relaxed">
                    Federal government websites often end in .gov or .mil. Before sharing sensitive information, make sure you're on a federal government site.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: "rgba(52,211,153,0.12)", border: "1px solid rgba(52,211,153,0.2)" }}
                >
                  <span className="text-base">🔒</span>
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-white/90 mb-0.5">
                    The site is secure.
                  </p>
                  <p className="text-[11px] text-white/50 leading-relaxed">
                    The <strong className="text-white/70">https://</strong> ensures that you are connecting to the official website and that any information you provide is encrypted and transmitted securely.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
