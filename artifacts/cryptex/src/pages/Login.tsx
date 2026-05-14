import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Eye, EyeOff, Shield, ArrowRight, ArrowLeft } from "lucide-react";

export default function Login() {
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/dashboard");
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden" style={{ background: "#030712" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-15 blur-[120px]"
          style={{ background: "radial-gradient(circle, #5D5FEF, transparent)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full opacity-10 blur-[100px]"
          style={{ background: "radial-gradient(circle, #48C6EF, transparent)" }} />
        <div className="absolute inset-0 opacity-[0.02]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "50px 50px" }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="rounded-3xl px-6 py-8 sm:p-8" style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.09)", backdropFilter: "blur(32px)", boxShadow: "0 40px 100px rgba(0,0,0,0.5), 0 0 60px rgba(93,95,239,0.08)" }}>
          <div className="flex flex-col items-center mb-8">
            <img src="/fdic-icon.webp" alt="FDIC" className="w-14 h-14 rounded-full object-cover mb-4" style={{ boxShadow: "0 0 30px rgba(93,95,239,0.3)" }} />
            <h1 className="text-2xl font-bold text-white tracking-tight">Welcome back</h1>
            <p className="text-white/45 text-sm mt-1">Sign in to FDIC SecureShield</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium text-white/40 uppercase tracking-wider mb-2 block">Email address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@institution.gov"
                className="w-full rounded-2xl px-4 py-3.5 text-sm text-white placeholder-white/25 outline-none transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)" }}
                onFocus={e => (e.currentTarget.style.borderColor = "rgba(93,95,239,0.5)")}
                onBlur={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)")}
              />
            </div>

            <div>
              <label className="text-xs font-medium text-white/40 uppercase tracking-wider mb-2 block">Password</label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-2xl px-4 py-3.5 pr-12 text-sm text-white placeholder-white/25 outline-none transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)" }}
                  onFocus={e => (e.currentTarget.style.borderColor = "rgba(93,95,239,0.5)")}
                  onBlur={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)")}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-[#f43f5e] px-1"
              >
                {error}
              </motion.p>
            )}

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-[#5D5FEF] w-3.5 h-3.5" />
                <span className="text-xs text-white/40">Remember me</span>
              </label>
              <a href="#" className="text-xs text-[#5D5FEF] hover:text-[#48C6EF] transition-colors">Forgot password?</a>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              className="w-full py-4 rounded-2xl text-white font-semibold text-sm flex items-center justify-center gap-2 mt-2 disabled:opacity-70 transition-opacity"
              style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)", boxShadow: "0 0 30px rgba(93,95,239,0.35)" }}
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z" />
                  </svg>
                  Authenticating…
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  Sign In Securely
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </form>

          <p className="text-center text-xs text-white/30 mt-6">
            No account?{" "}
            <a
              href="#"
              onClick={e => { e.preventDefault(); navigate("/signup"); }}
              className="text-[#5D5FEF] hover:text-[#48C6EF] transition-colors font-medium"
            >
              Create one free
            </a>
          </p>
        </div>

        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-xs text-white/30 hover:text-white/60 transition-colors mx-auto mt-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to homepage
        </button>
      </motion.div>
    </div>
  );
}
