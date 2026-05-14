import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Twitter, Github, Linkedin, Youtube } from "lucide-react";

const footerLinks = {
  Platform: ["Transaction Monitor", "Fraud Alerts", "ACH Protection", "Wire Security", "Card Verification", "API"],
  Company: ["About", "Blog", "Careers", "Press", "Partners"],
  Support: ["Help Center", "Contact Us", "Status Page", "Security Hotline"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "FDIC Compliance"],
};

const socials = [
  { Icon: Twitter, label: "Twitter" },
  { Icon: Github, label: "GitHub" },
  { Icon: Linkedin, label: "LinkedIn" },
  { Icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="border-t border-white/5" style={{ background: "rgba(3,7,18,0.8)" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img src="/fdic-icon.webp" alt="FDIC" className="w-9 h-9 rounded-full object-cover" />
              <div className="flex flex-col leading-none">
                <span className="text-white font-bold text-lg tracking-tight">FDIC SecureShield</span>
                <span className="text-white/35 text-[10px] font-medium tracking-widest uppercase mt-0.5">Federal Deposit Insurance Corporation</span>
              </div>
            </div>

            <div className="mb-6">
              <img
                src="/fdic-nobg.png"
                alt="FDIC"
                className="h-8 object-contain mb-4"
                style={{ filter: "brightness(0) invert(1) opacity(0.35)" }}
              />
              <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                Protecting FDIC-insured institutions with real-time fraud detection, transaction monitoring, and automated compliance since 1933.
              </p>
            </div>

            <div className="mb-6">
              <p className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">Security bulletins</p>
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none focus:border-white/20 transition-colors"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)" }}
                >
                  <ArrowRight className="w-4 h-4 text-white" />
                </motion.button>
              </div>
            </div>
            <div className="flex gap-3">
              {socials.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white/40 hover:text-white transition-all duration-200 hover:bg-white/5"
                  style={{ border: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 grid sm:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-4">{category}</h4>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-white/40 hover:text-white/80 transition-colors duration-150"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img src="/fdic-icon.webp" alt="FDIC" className="w-5 h-5 rounded-full object-cover opacity-40" />
            <p className="text-white/25 text-xs">
              &copy; {new Date().getFullYear()} FDIC SecureShield. All rights reserved. Member FDIC.
            </p>
          </div>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a key={item} href="#" className="text-white/25 hover:text-white/50 text-xs transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
