import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, RefreshCw } from "lucide-react";

const currencies = ["USD", "EUR", "GBP", "JPY", "CAD"];
const tokens = [
  { symbol: "BTC", name: "Bitcoin", rate: 39241 },
  { symbol: "ETH", name: "Ethereum", rate: 2681 },
  { symbol: "SOL", name: "Solana", rate: 98 },
  { symbol: "BNB", name: "BNB", rate: 412 },
  { symbol: "USDC", name: "USD Coin", rate: 1 },
];

export default function PurchaseWidget() {
  const [currency, setCurrency] = useState("USD");
  const [token, setToken] = useState(tokens[0]);
  const [amount, setAmount] = useState("500");
  const [showCurrencyDrop, setShowCurrencyDrop] = useState(false);
  const [showTokenDrop, setShowTokenDrop] = useState(false);

  const parsed = parseFloat(amount) || 0;
  const received = parsed > 0 ? (parsed / token.rate).toFixed(6) : "0.000000";
  const fee = (parsed * 0.015).toFixed(2);

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6"
              style={{ background: "rgba(72,198,239,0.1)", border: "1px solid rgba(72,198,239,0.2)", color: "#48C6EF" }}>
              Buy Instantly
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5 leading-tight">
              From dollars to crypto in under 60 seconds
            </h2>
            <p className="text-white/55 leading-relaxed mb-8">
              Select your asset, enter an amount, and confirm. Your crypto is on its way before the page finishes loading.
            </p>
            <div className="flex flex-col gap-3">
              {["No signup required for small amounts", "Live exchange rates, always accurate", "Funds arrive directly to your wallet"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-white/60">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#48C6EF]" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="rounded-3xl p-8" style={{ background: "rgba(15,23,42,0.7)", border: "1px solid rgba(255,255,255,0.09)", backdropFilter: "blur(24px)", boxShadow: "0 30px 80px rgba(0,0,0,0.4), 0 0 40px rgba(93,95,239,0.08)" }}>
              <div className="text-sm font-semibold text-white mb-6">Buy Crypto</div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-white/40 font-medium mb-2 block uppercase tracking-wider">You Pay</label>
                  <div className="flex items-center gap-3 rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <input
                      data-testid="widget-amount-input"
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="flex-1 bg-transparent text-xl font-bold text-white outline-none placeholder-white/20 min-w-0"
                      placeholder="0.00"
                    />
                    <div className="relative flex-shrink-0">
                      <button
                        data-testid="widget-currency-selector"
                        onClick={() => { setShowCurrencyDrop(!showCurrencyDrop); setShowTokenDrop(false); }}
                        className="flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white transition-colors px-3 py-1.5 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.06)" }}
                      >
                        {currency}
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showCurrencyDrop ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {showCurrencyDrop && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.96 }}
                            transition={{ duration: 0.15 }}
                            className="absolute right-0 top-full mt-2 w-28 rounded-2xl overflow-hidden z-10"
                            style={{ background: "rgba(15,23,42,0.98)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(20px)" }}
                          >
                            {currencies.map((c) => (
                              <button key={c} onClick={() => { setCurrency(c); setShowCurrencyDrop(false); }}
                                className={`w-full text-left px-4 py-2.5 text-sm hover:bg-white/5 transition-colors ${c === currency ? "text-white font-semibold" : "text-white/60"}`}>
                                {c}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(93,95,239,0.15)" }}>
                    <RefreshCw className="w-3.5 h-3.5 text-[#5D5FEF]" />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-white/40 font-medium mb-2 block uppercase tracking-wider">You Receive</label>
                  <div className="flex items-center gap-3 rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <div className="flex-1 text-xl font-bold text-white">
                      <motion.span key={received} initial={{ opacity: 0.3 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                        {received}
                      </motion.span>
                    </div>
                    <div className="relative flex-shrink-0">
                      <button
                        data-testid="widget-token-selector"
                        onClick={() => { setShowTokenDrop(!showTokenDrop); setShowCurrencyDrop(false); }}
                        className="flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white transition-colors px-3 py-1.5 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.06)" }}
                      >
                        {token.symbol}
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showTokenDrop ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {showTokenDrop && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.96 }}
                            transition={{ duration: 0.15 }}
                            className="absolute right-0 top-full mt-2 w-44 rounded-2xl overflow-hidden z-10"
                            style={{ background: "rgba(15,23,42,0.98)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(20px)" }}
                          >
                            {tokens.map((t) => (
                              <button key={t.symbol} onClick={() => { setToken(t); setShowTokenDrop(false); }}
                                className={`w-full text-left px-4 py-3 flex items-center justify-between hover:bg-white/5 transition-colors ${t.symbol === token.symbol ? "text-white" : "text-white/60"}`}>
                                <div>
                                  <div className="text-sm font-semibold">{t.symbol}</div>
                                  <div className="text-xs text-white/40">{t.name}</div>
                                </div>
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-white/40 px-1">
                  <span>Network fee</span>
                  <span className="text-white/60">${fee} {currency}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-white/40 px-1">
                  <span>Exchange rate</span>
                  <span className="text-white/60">1 {token.symbol} = ${token.rate.toLocaleString()} {currency}</span>
                </div>

                <motion.button
                  data-testid="widget-buy-button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-2xl text-white font-semibold flex items-center justify-center gap-2 mt-2"
                  style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)", boxShadow: "0 0 30px rgba(93,95,239,0.35)" }}
                >
                  Buy {token.symbol} Now
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>

              <p className="text-center text-xs text-white/25 mt-5">
                Rates updated every 10 seconds. All transactions are secured and encrypted.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
