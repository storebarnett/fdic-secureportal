import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Protect", href: "#" },
  { label: "Monitor", href: "#" },
  { label: "Verify", href: "#" },
];

const securityServices = [
  "ACH Fraud Detection", "Card Verification", "Wire Protection",
  "Duplicate Transaction Guard", "Suspicious Payment Alerts", "Real-time Monitoring",
];

const resources = [
  "Documentation", "Security Blog", "API Reference", "Compliance", "Status Page",
];

function DropdownMenu({ label, items }: { label: string; items: string[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        className="flex items-center gap-1 text-white/70 hover:text-white transition-colors duration-200 text-sm font-medium py-2"
        onClick={() => setOpen(!open)}
      >
        {label}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute top-full left-0 mt-2 w-56 rounded-[18px] overflow-hidden z-50"
            style={{
              background: "rgba(15, 23, 42, 0.95)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            }}
          >
            <div className="py-2">
              {items.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="block px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all duration-150"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed left-0 right-0 z-50 transition-all duration-500"
        style={{
          top: "32px",
          background: scrolled ? "rgba(3,7,18,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <img
              src="/fdic-icon.webp"
              alt="FDIC"
              className="w-9 h-9 rounded-full object-cover"
              style={{ filter: "brightness(1.1)" }}
            />
            <div className="flex flex-col leading-none">
              <span className="text-white font-bold text-base tracking-tight">FDIC</span>
              <span className="text-white/40 text-[10px] font-medium tracking-widest uppercase">SecureShield</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white/70 hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
            <DropdownMenu label="Security Services" items={securityServices} />
            <DropdownMenu label="Resources" items={resources} />
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a href="/login" className="text-white/70 hover:text-white transition-colors duration-200 text-sm font-medium px-4 py-2">
              Log in
            </a>
            <a
              href="/signup"
              className="text-sm font-semibold px-5 py-2.5 rounded-2xl text-white transition-all duration-200 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)", boxShadow: "0 0 20px rgba(93,95,239,0.3)" }}
            >
              Get Protected
            </a>
          </div>

          <button
            className="lg:hidden text-white/70 hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{ background: "rgba(3,7,18,0.98)", backdropFilter: "blur(20px)" }}
          >
            <div className="flex flex-col h-full pt-20 px-6 pb-8 overflow-y-auto">
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/5">
                <img src="/fdic-icon.webp" alt="FDIC" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <div className="text-white font-bold text-lg">FDIC SecureShield</div>
                  <div className="text-white/40 text-xs">Federal Deposit Insurance Corporation</div>
                </div>
              </div>
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="py-4 text-lg font-medium text-white/80 border-b border-white/5"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              {[{ label: "Security Services", items: securityServices }, { label: "Resources", items: resources }].map(({ label, items }) => (
                <div key={label} className="border-b border-white/5">
                  <button
                    className="w-full py-4 text-lg font-medium text-white/80 flex items-center justify-between"
                    onClick={() => setMobileDropdown(mobileDropdown === label ? null : label)}
                  >
                    {label}
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileDropdown === label ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {mobileDropdown === label && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-3 pl-4 flex flex-col gap-1">
                          {items.map((item) => (
                            <a key={item} href="#" className="py-2 text-white/50 hover:text-white text-sm transition-colors">
                              {item}
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <div className="mt-auto pt-8 flex flex-col gap-3">
                <a href="/login" className="text-center py-3 rounded-2xl border border-white/10 text-white/80 text-sm font-medium">
                  Log in
                </a>
                <a href="/signup" className="text-center py-3 rounded-2xl text-white text-sm font-semibold"
                  style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)" }}>
                  Get Protected
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
