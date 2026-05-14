import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import {
  LayoutDashboard, Activity, Bell, FileText, Settings,
  ArrowLeft, LogOut, ChevronDown, ChevronRight,
  Shield, ShieldCheck, Flag, Ban, Eye, EyeOff,
  Lock, Smartphone, Globe, CreditCard, AlertOctagon,
  CheckCircle, User, MapPin, Phone, X, Zap, Building2, Star,
  RefreshCcw, Menu,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Profile {
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  last4: string;
}

// ─── Static transaction data ──────────────────────────────────────────────────
const CARD_TX = {
  id: "TXN-K7R2MX",
  channel: "Card",
  channelShort: "CARD",
  channelColor: "#8b5cf6",
  amount: 247,
  institution: "Atlantic Federal Credit Union",
  routing: "—",
  last4: "4917",
  status: "Cleared" as const,
  riskScore: 14,
  timestamp: "02:47:09",
  date: "May 14, 2026",
  note: "Point-of-sale purchase. Card present. Velocity check passed. No anomalies detected.",
  merchant: "Home Depot #3841 — Baltimore, MD",
};

const ACH_TX = {
  id: "TXN-A9P4QW",
  channel: "ACH Transfer",
  channelShort: "ACH-D",
  channelColor: "#5D5FEF",
  amount: 612,
  institution: "Riverside Community Bank",
  routing: "021000089",
  last4: "7230",
  status: "Under Review" as const,
  riskScore: 71,
  timestamp: "01:12:44",
  date: "May 14, 2026",
  note: "ACH debit initiated. Beneficiary not in approved whitelist. Amount exceeds rolling 30-day average. Flagged for manual review.",
  merchant: "Outbound transfer to external account",
};

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(n);

const STATUS_CFG = {
  Cleared:        { color: "#34d399", bg: "rgba(52,211,153,0.12)"  },
  Flagged:        { color: "#f43f5e", bg: "rgba(244,63,94,0.12)"   },
  Pending:        { color: "#fbbf24", bg: "rgba(251,191,36,0.12)"  },
  "Under Review": { color: "#60a5fa", bg: "rgba(96,165,250,0.12)"  },
  Cancelled:      { color: "#a78bfa", bg: "rgba(167,139,250,0.12)" },
};

// ─── Field ────────────────────────────────────────────────────────────────────
function ProfileField({
  label, field, placeholder, type = "text", maxLen, hint,
  icon: Icon, value, error, onChange,
}: {
  label: string; field: keyof Profile; placeholder: string;
  type?: string; maxLen?: number; hint?: string; icon: React.ElementType;
  value: string; error?: string;
  onChange: (k: keyof Profile, v: string) => void;
}) {
  return (
    <div>
      <label className="text-[11px] font-semibold text-white/40 uppercase tracking-wider mb-2 block">{label}</label>
      <div className="relative">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25 pointer-events-none" />
        <input
          type={type}
          value={value}
          onChange={e => onChange(field, e.target.value)}
          placeholder={placeholder}
          maxLength={maxLen}
          className="w-full rounded-2xl pl-11 pr-4 py-3.5 text-sm text-white placeholder-white/20 outline-none transition-all duration-200"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: `1px solid ${error ? "rgba(244,63,94,0.5)" : "rgba(255,255,255,0.08)"}`,
          }}
          onFocus={e => (e.currentTarget.style.borderColor = "rgba(93,95,239,0.5)")}
          onBlur={e => (e.currentTarget.style.borderColor = error ? "rgba(244,63,94,0.5)" : "rgba(255,255,255,0.08)")}
        />
      </div>
      {error && <p className="text-[11px] text-[#f43f5e] mt-1.5 pl-1">{error}</p>}
      {hint && !error && <p className="text-[11px] text-white/25 mt-1.5 pl-1">{hint}</p>}
    </div>
  );
}

// ─── Onboarding Form ──────────────────────────────────────────────────────────
function ProfileSetup({ onComplete }: { onComplete: (p: Profile) => void }) {
  const [form, setForm] = useState<Profile>({ firstName: "", lastName: "", address: "", phone: "", last4: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Profile>>({});

  const handleChange = (k: keyof Profile, v: string) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e: Partial<Profile> = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.address.trim()) e.address = "Required";
    if (!form.phone.trim()) e.phone = "Required";
    if (form.last4.length !== 4 || !/^\d{4}$/.test(form.last4)) e.last4 = "Must be exactly 4 digits";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); onComplete(form); }, 1100);
  };

  return (
    <div className="flex items-start justify-center py-6 px-0 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-xl"
      >
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(93,95,239,0.15)" }}>
              <Shield className="w-4 h-4 text-[#5D5FEF]" />
            </div>
            <span className="text-xs font-semibold text-[#5D5FEF] uppercase tracking-widest">Account Setup</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-white mb-2">Verify your identity</h1>
          <p className="text-white/45 text-sm leading-relaxed">
            To activate fraud monitoring, we need a few details to link your profile to your financial records.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-3xl p-5 lg:p-7 space-y-4"
          style={{ background: "rgba(15,23,42,0.7)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ProfileField label="First name" field="firstName" placeholder="Jane" icon={User} value={form.firstName} error={errors.firstName} onChange={handleChange} />
            <ProfileField label="Last name" field="lastName" placeholder="Smith" icon={User} value={form.lastName} error={errors.lastName} onChange={handleChange} />
          </div>
          <ProfileField label="Home address" field="address" placeholder="123 Main St, Baltimore, MD 21201" icon={MapPin} value={form.address} error={errors.address} onChange={handleChange} />
          <ProfileField label="Phone number" field="phone" placeholder="+1 (555) 000-0000" type="tel" icon={Phone} value={form.phone} error={errors.phone} onChange={handleChange} />
          <ProfileField
            label="Last 4 digits"
            field="last4"
            placeholder="e.g. 4917"
            maxLen={4}
            hint="Last 4 digits of your debit/credit card or account number"
            icon={CreditCard}
            value={form.last4}
            error={errors.last4}
            onChange={handleChange}
          />

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            className="w-full py-4 rounded-2xl text-white font-semibold text-sm flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
            style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)", boxShadow: "0 0 30px rgba(93,95,239,0.3)" }}
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z" />
                </svg>
                Verifying…
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                Activate Protection
              </>
            )}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}

// ─── Transaction Card ─────────────────────────────────────────────────────────
function TxCard({ tx, profile }: { tx: typeof CARD_TX | typeof ACH_TX; profile: Profile }) {
  const [open, setOpen] = useState(false);
  const sc = STATUS_CFG[tx.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl overflow-hidden"
      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-3 px-4 py-4 hover:bg-white/3 transition-colors text-left"
      >
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${tx.channelColor}18` }}>
          {tx.channelShort === "CARD"
            ? <CreditCard className="w-4 h-4" style={{ color: tx.channelColor }} />
            : <Activity className="w-4 h-4" style={{ color: tx.channelColor }} />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-mono text-white/40">{tx.id}</span>
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-lg" style={{ background: `${tx.channelColor}18`, color: tx.channelColor }}>{tx.channelShort}</span>
          </div>
          <div className="text-sm font-semibold text-white mt-0.5 truncate">{tx.merchant}</div>
          <div className="text-xs text-white/35 truncate">••••{tx.last4}</div>
        </div>
        <div className="flex flex-col items-end gap-1.5 flex-shrink-0 ml-2">
          <span className="text-sm font-bold text-white">{fmt(tx.amount)}</span>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1" style={{ background: sc.bg, color: sc.color }}>
            <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: sc.color }} />
            {tx.status}
          </span>
        </div>
        <div className="ml-1 text-white/25 flex-shrink-0">
          {open ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-0 border-t border-white/5">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-4 mb-3">
                {[
                  { label: "Date & Time", value: `${tx.date}, ${tx.timestamp}` },
                  { label: "Routing", value: tx.routing },
                  { label: "Risk Score", value: `${tx.riskScore} / 100` },
                  { label: "Account Holder", value: `${profile.firstName} ${profile.lastName}` },
                  { label: "Acct / Card", value: `••••${profile.last4}` },
                  { label: "Channel", value: tx.channel },
                ].map(item => (
                  <div key={item.label} className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <div className="text-[9px] text-white/30 uppercase tracking-widest mb-1">{item.label}</div>
                    <div className="text-xs font-semibold text-white">{item.value}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                <div className="text-[9px] text-white/30 uppercase tracking-widest mb-1.5">Analysis Note</div>
                <p className="text-xs text-white/55 leading-relaxed">{tx.note}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Overview Tab ─────────────────────────────────────────────────────────────
function OverviewTab({ profile }: { profile: Profile }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base lg:text-lg font-bold text-white mb-1">Welcome, {profile.firstName}</h2>
        <p className="text-sm text-white/40">Your account is active and being monitored.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl p-4" style={{ background: "rgba(52,211,153,0.06)", border: "1px solid rgba(52,211,153,0.15)" }}>
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-semibold text-emerald-400">Protected</span>
          </div>
          <div className="text-2xl font-bold text-white">2</div>
          <div className="text-xs text-white/40 mt-0.5">Monitored txns</div>
        </div>
        <div className="rounded-2xl p-4" style={{ background: "rgba(96,165,250,0.06)", border: "1px solid rgba(96,165,250,0.15)" }}>
          <div className="flex items-center gap-2 mb-2">
            <AlertOctagon className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-semibold text-blue-400">Review</span>
          </div>
          <div className="text-2xl font-bold text-white">1</div>
          <div className="text-xs text-white/40 mt-0.5">Under review</div>
        </div>
      </div>

      <div className="rounded-2xl p-4 lg:p-5" style={{ background: "rgba(15,23,42,0.6)", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-3">Your Profile</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
          {[
            { label: "Full Name", value: `${profile.firstName} ${profile.lastName}` },
            { label: "Phone", value: profile.phone },
            { label: "Address", value: profile.address },
            { label: "Protected Acct", value: `Ending ••••${profile.last4}` },
          ].map(item => (
            <div key={item.label}>
              <div className="text-[10px] text-white/30 uppercase tracking-widest">{item.label}</div>
              <div className="text-sm text-white font-medium mt-0.5 break-words">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Transactions Tab ─────────────────────────────────────────────────────────
function TransactionsTab({ profile }: { profile: Profile }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base lg:text-lg font-bold text-white">Transactions</h2>
        <span className="text-xs text-white/30">2 monitored</span>
      </div>
      <TxCard tx={CARD_TX} profile={profile} />
      <TxCard tx={ACH_TX} profile={profile} />
    </div>
  );
}

// ─── Alerts Tab ───────────────────────────────────────────────────────────────
const ALERTS = [
  {
    id: "ALT-001",
    title: "Unusual ACH Transfer Detected",
    short: "ACH debit of $612 flagged — amount exceeds your 30-day rolling average.",
    detail: "On May 14, 2026 at 01:12 AM, an ACH debit of $612 was initiated from account ending ••••7230 at Riverside Community Bank (routing 021000089). This amount exceeds your 30-day rolling average and is being sent to a beneficiary not on your approved whitelist. The transaction has been placed under manual review. No funds have been moved. Please verify this transaction is legitimate before it is released.",
    severity: "high",
    time: "01:12 AM",
    date: "May 14, 2026",
    txId: "TXN-A9P4QW",
  },
  {
    id: "ALT-002",
    title: "Login from Unrecognized Location",
    short: "Your account was accessed from a new IP address in Baltimore, MD.",
    detail: "A sign-in to your FDIC SecureShield account was detected from IP 104.21.45.72 (Baltimore, MD, United States) at 11:47 PM on May 13, 2026. This is the first time your account has been accessed from this location. If this was you, no action is required. If you did not initiate this login, we recommend resetting your password immediately and reviewing your active sessions.",
    severity: "medium",
    time: "11:47 PM",
    date: "May 13, 2026",
    txId: null,
  },
];

function AlertsTab() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base lg:text-lg font-bold text-white">Alerts</h2>
        <span className="text-xs text-white/30">2 notifications</span>
      </div>
      {ALERTS.map(a => {
        const isOpen = expanded === a.id;
        const sevColor = a.severity === "high" ? "#f43f5e" : "#fbbf24";
        const sevBg = a.severity === "high" ? "rgba(244,63,94,0.08)" : "rgba(251,191,36,0.08)";
        const sevBorder = a.severity === "high" ? "rgba(244,63,94,0.2)" : "rgba(251,191,36,0.2)";

        return (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl overflow-hidden"
            style={{ background: sevBg, border: `1px solid ${sevBorder}` }}
          >
            <button
              onClick={() => setExpanded(isOpen ? null : a.id)}
              className="w-full flex items-start gap-3 px-4 py-4 text-left"
            >
              <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${sevColor}20` }}>
                <Bell className="w-4 h-4" style={{ color: sevColor }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-sm font-semibold text-white">{a.title}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide" style={{ background: `${sevColor}20`, color: sevColor }}>
                    {a.severity === "high" ? "High" : "Medium"}
                  </span>
                </div>
                <p className="text-xs text-white/50 leading-relaxed">{a.short}</p>
                <div className="text-[11px] text-white/30 mt-1">{a.date} · {a.time}</div>
              </div>
              <div className="text-white/25 flex-shrink-0 mt-1">
                {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </div>
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 border-t border-white/5">
                    <p className="text-sm text-white/60 leading-relaxed mt-4">{a.detail}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-4">
                      {a.severity === "high" && (
                        <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-emerald-400 transition-colors hover:bg-emerald-400/10" style={{ border: "1px solid rgba(52,211,153,0.25)" }}>
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Confirm it was me
                        </button>
                      )}
                      <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#f43f5e] transition-colors hover:bg-red-400/10" style={{ border: "1px solid rgba(244,63,94,0.25)" }}>
                        <Flag className="w-3.5 h-3.5" />
                        This wasn't me
                      </button>
                      <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white/40 transition-colors hover:bg-white/5" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
                        <Ban className="w-3.5 h-3.5" />
                        Dismiss
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

// ─── Compliance Tab ───────────────────────────────────────────────────────────
function ComplianceTab({ profile }: { profile: Profile }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base lg:text-lg font-bold text-white mb-1">Compliance Summary</h2>
        <p className="text-sm text-white/40">Your account's regulatory standing under FDIC guidelines.</p>
      </div>
      <div className="rounded-2xl p-4 flex items-center gap-3" style={{ background: "rgba(52,211,153,0.06)", border: "1px solid rgba(52,211,153,0.15)" }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(52,211,153,0.15)" }}>
          <CheckCircle className="w-5 h-5 text-emerald-400" />
        </div>
        <div>
          <div className="text-sm font-bold text-emerald-400">Compliant</div>
          <div className="text-xs text-white/45 mt-0.5">All FDIC Regulation E and Bank Secrecy Act requirements are met.</div>
        </div>
      </div>
      <div className="rounded-2xl p-4 space-y-3" style={{ background: "rgba(15,23,42,0.6)", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="text-xs font-semibold text-white/50 uppercase tracking-widest">Regulatory Checks</div>
        {[
          { label: "FDIC Regulation E Coverage", status: "Passed" },
          { label: "Bank Secrecy Act (BSA) Monitoring", status: "Active" },
          { label: "Anti-Money Laundering (AML) Screen", status: "Passed" },
          { label: "OFAC Sanctions List Check", status: "Clear" },
          { label: "Know Your Customer (KYC) Verification", status: "Verified" },
        ].map(item => (
          <div key={item.label} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
            <span className="text-xs lg:text-sm text-white/60 leading-snug pr-3">{item.label}</span>
            <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 flex-shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {item.status}
            </span>
          </div>
        ))}
      </div>
      <div className="rounded-2xl px-4 py-3" style={{ background: "rgba(15,23,42,0.4)", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="text-[11px] text-white/25 leading-relaxed">
          Account: <span className="text-white/50">{profile.firstName} {profile.lastName}</span> · Last audit: <span className="text-white/50">May 14, 2026</span> · Next: <span className="text-white/50">Aug 14, 2026</span>
        </div>
      </div>
    </div>
  );
}

// ─── Settings Tab ─────────────────────────────────────────────────────────────
const SECURITY_SETTINGS = [
  { id: "2fa", icon: Smartphone, label: "Two-Factor Authentication", desc: "Require a code from your phone on every login.", default: true },
  { id: "login_alerts", icon: Bell, label: "Login Alerts", desc: "Email notification whenever your account is accessed.", default: true },
  { id: "txn_alerts", icon: AlertOctagon, label: "Transaction Alerts", desc: "Notify me for every transaction over $500.", default: true },
  { id: "geo_lock", icon: Globe, label: "Geographic Lock", desc: "Block logins from outside the United States.", default: false },
  { id: "card_freeze", icon: CreditCard, label: "Card Freeze", desc: "Temporarily freeze your linked debit/credit card.", default: false },
  { id: "biometric", icon: Lock, label: "Biometric Login", desc: "Use Face ID or fingerprint instead of a password.", default: false },
  { id: "dark_web", icon: Eye, label: "Dark Web Monitoring", desc: "Alert me if my information appears in a data breach.", default: true },
  { id: "session_timeout", icon: EyeOff, label: "Auto Session Timeout", desc: "Sign out after 15 minutes of inactivity.", default: true },
];

function SettingsTab() {
  const [toggles, setToggles] = useState<Record<string, boolean>>(
    Object.fromEntries(SECURITY_SETTINGS.map(s => [s.id, s.default]))
  );

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base lg:text-lg font-bold text-white mb-1">Security Settings</h2>
        <p className="text-sm text-white/40">Manage how SecureShield protects your account.</p>
      </div>
      <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(15,23,42,0.6)", border: "1px solid rgba(255,255,255,0.07)" }}>
        {SECURITY_SETTINGS.map((s, i) => {
          const Icon = s.icon;
          const on = toggles[s.id];
          return (
            <div key={s.id} className={`flex items-center gap-3 px-4 py-3.5 ${i < SECURITY_SETTINGS.length - 1 ? "border-b border-white/5" : ""}`}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: on ? "rgba(93,95,239,0.15)" : "rgba(255,255,255,0.04)" }}>
                <Icon className="w-3.5 h-3.5" style={{ color: on ? "#8B8EF8" : "rgba(255,255,255,0.25)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white leading-snug">{s.label}</div>
                <div className="text-xs text-white/40 mt-0.5 leading-snug">{s.desc}</div>
              </div>
              <button
                onClick={() => setToggles(t => ({ ...t, [s.id]: !t[s.id] }))}
                className="relative w-10 h-5 rounded-full flex-shrink-0 transition-all duration-300 ml-2"
                style={{ background: on ? "#5D5FEF" : "rgba(255,255,255,0.1)" }}
              >
                <motion.div
                  animate={{ x: on ? 18 : 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-md"
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Protection Plan Modal ────────────────────────────────────────────────────
const STRIPE_LINK = "https://buy.stripe.com/placeholder";

const PLANS = [
  {
    id: "basic",
    icon: Shield,
    name: "Basic",
    price: "$9",
    period: "/mo",
    color: "#48C6EF",
    gradient: "linear-gradient(135deg, rgba(72,198,239,0.15), rgba(72,198,239,0.05))",
    border: "rgba(72,198,239,0.25)",
    glow: "rgba(72,198,239,0.2)",
    features: [
      "Real-time card transaction monitoring",
      "Email alerts on suspicious activity",
      "Basic fraud score on every transaction",
      "FDIC Regulation E coverage",
      "Up to $10,000 in dispute protection",
    ],
    missing: ["ACH & wire monitoring", "Dark web breach alerts", "24/7 analyst support", "Priority dispute resolution"],
  },
  {
    id: "pro",
    icon: Star,
    name: "Pro",
    price: "$29",
    period: "/mo",
    color: "#5D5FEF",
    gradient: "linear-gradient(135deg, rgba(93,95,239,0.2), rgba(93,95,239,0.07))",
    border: "rgba(93,95,239,0.4)",
    glow: "rgba(93,95,239,0.3)",
    badge: "Most Popular",
    features: [
      "Everything in Basic",
      "ACH & wire transfer monitoring",
      "Dark web breach monitoring",
      "SMS + push transaction alerts",
      "Advanced AI fraud scoring",
      "Up to $100,000 in dispute protection",
      "Priority email support (< 4 hr response)",
    ],
    missing: ["24/7 dedicated analyst", "Multi-account coverage"],
  },
  {
    id: "enterprise",
    icon: Building2,
    name: "Enterprise",
    price: "$99",
    period: "/mo",
    color: "#f59e0b",
    gradient: "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.05))",
    border: "rgba(245,158,11,0.3)",
    glow: "rgba(245,158,11,0.2)",
    features: [
      "Everything in Pro",
      "Multi-account & multi-user coverage",
      "24/7 dedicated SOC analyst",
      "Compliance reporting (BSA, AML, OFAC)",
      "Custom transaction whitelists",
      "Unlimited dispute protection",
      "Phone + dedicated Slack channel",
    ],
    missing: [],
  },
];

const MISSING_WITHOUT_PLAN = [
  { icon: Shield, text: "Real-time fraud detection" },
  { icon: AlertOctagon, text: "Instant suspicious activity alerts" },
  { icon: Eye, text: "Dark web monitoring" },
  { icon: Lock, text: "Dispute protection up to $100K" },
  { icon: Globe, text: "ACH, wire, and card monitoring" },
  { icon: ShieldCheck, text: "FDIC compliance reports" },
];

function ProtectionModal({ onClose }: { onClose: () => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [redirecting, setRedirecting] = useState(false);

  const handleSelect = (planId: string) => {
    setSelected(planId);
    setRedirecting(true);
    setTimeout(() => {
      window.open(STRIPE_LINK, "_blank");
      setRedirecting(false);
    }, 800);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ background: "rgba(3,7,18,0.85)", backdropFilter: "blur(10px)" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="w-full sm:max-w-2xl lg:max-w-4xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl"
        style={{ background: "rgba(10,15,30,0.98)", border: "1px solid rgba(255,255,255,0.09)", boxShadow: "0 50px 120px rgba(0,0,0,0.7)" }}
      >
        <div className="flex items-center justify-between px-5 lg:px-7 py-4 border-b border-white/5 sticky top-0 z-10"
          style={{ background: "rgba(10,15,30,0.98)", backdropFilter: "blur(20px)" }}>
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#f43f5e] animate-pulse" />
              <span className="text-xs font-semibold text-[#f43f5e] uppercase tracking-widest">Currently Unprotected</span>
            </div>
            <h2 className="text-base lg:text-xl font-bold text-white">Choose your protection plan</h2>
          </div>
          <button onClick={onClose}
            className="w-9 h-9 rounded-2xl flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-all flex-shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 lg:px-7 py-5 space-y-5">
          <div className="rounded-2xl p-4" style={{ background: "rgba(244,63,94,0.05)", border: "1px solid rgba(244,63,94,0.15)" }}>
            <p className="text-sm font-semibold text-white/70 mb-3">Without a plan, your account is exposed to:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {MISSING_WITHOUT_PLAN.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(244,63,94,0.12)" }}>
                    <Icon className="w-3 h-3 text-[#f43f5e]" />
                  </div>
                  <span className="text-xs text-white/50">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {PLANS.map(plan => {
              const Icon = plan.icon;
              const isSelected = selected === plan.id;
              return (
                <motion.div
                  key={plan.id}
                  whileHover={{ y: -2 }}
                  className="rounded-2xl p-4 flex flex-col relative cursor-pointer transition-all duration-200"
                  style={{
                    background: isSelected ? plan.gradient : "rgba(255,255,255,0.03)",
                    border: `1px solid ${isSelected ? plan.border : "rgba(255,255,255,0.07)"}`,
                    boxShadow: isSelected ? `0 0 30px ${plan.glow}` : "none",
                  }}
                  onClick={() => !redirecting && setSelected(plan.id)}
                >
                  {(plan as any).badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold px-3 py-1 rounded-full text-white whitespace-nowrap"
                      style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)" }}>
                      {(plan as any).badge}
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `${plan.color}20` }}>
                        <Icon className="w-3.5 h-3.5" style={{ color: plan.color }} />
                      </div>
                      <span className="text-sm font-bold text-white">{plan.name}</span>
                    </div>
                    <div>
                      <span className="text-2xl font-bold text-white">{plan.price}</span>
                      <span className="text-xs text-white/40">{plan.period}</span>
                    </div>
                  </div>

                  <div className="flex-1 space-y-1.5 mb-4">
                    {plan.features.map(f => (
                      <div key={f} className="flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: plan.color }} />
                        <span className="text-xs text-white/60 leading-relaxed">{f}</span>
                      </div>
                    ))}
                    {plan.missing.map(f => (
                      <div key={f} className="flex items-start gap-2 opacity-35">
                        <X className="w-3 h-3 flex-shrink-0 mt-0.5 text-white/40" />
                        <span className="text-xs text-white/40 leading-relaxed line-through">{f}</span>
                      </div>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={e => { e.stopPropagation(); handleSelect(plan.id); }}
                    disabled={redirecting}
                    className="w-full py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all disabled:opacity-70"
                    style={{
                      background: isSelected ? `linear-gradient(135deg, ${plan.color}, ${plan.color}cc)` : "rgba(255,255,255,0.07)",
                      border: isSelected ? "none" : "1px solid rgba(255,255,255,0.1)",
                      boxShadow: isSelected ? `0 0 20px ${plan.glow}` : "none",
                    }}
                  >
                    {redirecting && selected === plan.id ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z" />
                        </svg>
                        Redirecting…
                      </>
                    ) : (
                      <>
                        <Zap className="w-3.5 h-3.5" />
                        Select {plan.name}
                      </>
                    )}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>

          <div className="rounded-2xl px-4 py-3.5 flex items-start gap-3"
            style={{ background: "rgba(72,198,239,0.05)", border: "1px solid rgba(72,198,239,0.15)" }}>
            <RefreshCcw className="w-4 h-4 text-[#48C6EF] flex-shrink-0 mt-0.5" />
            <p className="text-xs text-white/55 leading-relaxed">
              <span className="text-[#48C6EF] font-semibold">100% Refundable · </span>
              The amount charged is fully refundable. You will not be permanently charged. This payment is solely for the purpose of verifying that you are the actual holder and owner of the financial account you are registering — a standard identity confirmation step required under FDIC guidelines. The hold will be released within 3–5 business days.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
type NavId = "overview" | "transactions" | "alerts" | "compliance" | "settings";

export default function Dashboard() {
  const [, navigate] = useLocation();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [activeNav, setActiveNav] = useState<NavId>("overview");
  const [showPlans, setShowPlans] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems: { id: NavId; icon: React.ElementType; label: string; badge?: number }[] = [
    { id: "overview",      icon: LayoutDashboard, label: "Overview" },
    { id: "transactions",  icon: Activity,        label: "Transactions" },
    { id: "alerts",        icon: Bell,            label: "Alerts", badge: 2 },
    { id: "compliance",    icon: FileText,        label: "Compliance" },
    { id: "settings",      icon: Settings,        label: "Settings" },
  ];

  const unlocked = !!profile;

  return (
    <div className="flex h-[100dvh] overflow-hidden" style={{ background: "#030712" }}>

      {/* ── Desktop Sidebar ───────────────────────────────────────────────── */}
      <aside className="hidden lg:flex w-56 flex-shrink-0 flex-col border-r border-white/5 z-10"
        style={{ background: "rgba(10,15,30,0.95)", backdropFilter: "blur(20px)" }}>
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-white/5">
          <img src="/fdic-icon.webp" alt="FDIC" className="w-7 h-7 rounded-full object-cover flex-shrink-0" />
          <div className="leading-none">
            <div className="text-white font-bold text-sm">SecureShield</div>
            <div className="text-white/30 text-[9px] uppercase tracking-widest mt-0.5">FDIC Portal</div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(({ id, icon: Icon, label, badge }) => {
            const disabled = !unlocked && id !== "overview";
            const active = activeNav === id;
            return (
              <button
                key={id}
                onClick={() => { if (!disabled) setActiveNav(id); }}
                disabled={disabled}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 ${active ? "text-white font-medium" : disabled ? "text-white/20 cursor-not-allowed" : "text-white/45 hover:text-white/70"}`}
                style={active ? { background: "rgba(93,95,239,0.15)" } : {}}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="flex-1 text-left">{label}</span>
                {badge !== undefined && unlocked && badge > 0 && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-[#f43f5e]" style={{ background: "rgba(244,63,94,0.15)" }}>
                    {badge}
                  </span>
                )}
                {disabled && <Lock className="w-3 h-3 text-white/15" />}
              </button>
            );
          })}
        </nav>

        <div className="px-3 pb-4 border-t border-white/5 pt-4 space-y-0.5">
          <button onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-white/70 transition-all">
            <ArrowLeft className="w-4 h-4" />
            Back to site
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-white/70 transition-all">
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </aside>

      {/* ── Mobile Sidebar Drawer ─────────────────────────────────────────── */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 lg:hidden"
              style={{ background: "rgba(3,7,18,0.7)", backdropFilter: "blur(4px)" }}
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -240 }}
              animate={{ x: 0 }}
              exit={{ x: -240 }}
              transition={{ type: "spring", stiffness: 400, damping: 40 }}
              className="fixed left-0 top-0 bottom-0 w-56 z-40 flex flex-col border-r border-white/5 lg:hidden"
              style={{ background: "rgba(10,15,30,0.98)", backdropFilter: "blur(20px)" }}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
                <div className="flex items-center gap-2.5">
                  <img src="/fdic-icon.webp" alt="FDIC" className="w-7 h-7 rounded-full object-cover" />
                  <div className="leading-none">
                    <div className="text-white font-bold text-sm">SecureShield</div>
                    <div className="text-white/30 text-[9px] uppercase tracking-widest mt-0.5">FDIC Portal</div>
                  </div>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="text-white/40 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 px-3 py-4 space-y-0.5">
                {navItems.map(({ id, icon: Icon, label, badge }) => {
                  const disabled = !unlocked && id !== "overview";
                  const active = activeNav === id;
                  return (
                    <button
                      key={id}
                      onClick={() => { if (!disabled) { setActiveNav(id); setSidebarOpen(false); } }}
                      disabled={disabled}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${active ? "text-white font-medium" : disabled ? "text-white/20 cursor-not-allowed" : "text-white/45 hover:text-white/70"}`}
                      style={active ? { background: "rgba(93,95,239,0.15)" } : {}}
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span className="flex-1 text-left">{label}</span>
                      {badge !== undefined && unlocked && badge > 0 && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-[#f43f5e]" style={{ background: "rgba(244,63,94,0.15)" }}>{badge}</span>
                      )}
                      {disabled && <Lock className="w-3 h-3 text-white/15" />}
                    </button>
                  );
                })}
              </nav>
              <div className="px-3 pb-4 border-t border-white/5 pt-4 space-y-0.5">
                <button onClick={() => navigate("/")}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-white/70 transition-all">
                  <ArrowLeft className="w-4 h-4" />Back to site
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-white/70 transition-all">
                  <LogOut className="w-4 h-4" />Sign out
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── Main Area ─────────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Header */}
        <header className="flex items-center justify-between px-4 lg:px-7 py-3 border-b border-white/5 flex-shrink-0"
          style={{ background: "rgba(10,15,30,0.8)", backdropFilter: "blur(20px)" }}>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-8 h-8 rounded-xl flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-all"
            >
              <Menu className="w-4 h-4" />
            </button>
            <h1 className="text-sm lg:text-base font-bold text-white capitalize">{activeNav}</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#f43f5e] px-2.5 py-1 rounded-full" style={{ background: "rgba(244,63,94,0.1)" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#f43f5e]" />
              <span className="hidden sm:inline">Unprotected</span>
            </div>
            <button
              onClick={() => setShowPlans(true)}
              className="flex items-center gap-1.5 text-xs font-semibold text-white px-3 py-1.5 rounded-full transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)", boxShadow: "0 0 14px rgba(93,95,239,0.35)" }}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Get Protected</span>
            </button>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #5D5FEF, #4063BD)" }}>
              {profile ? profile.firstName[0].toUpperCase() : "?"}
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 lg:px-7 py-5 lg:py-7 pb-24 lg:pb-7">
          <AnimatePresence mode="wait">
            {!unlocked ? (
              <motion.div key="setup" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ProfileSetup onComplete={(p) => { setProfile(p); setActiveNav("overview"); }} />
              </motion.div>
            ) : (
              <motion.div key={activeNav} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                {activeNav === "overview"     && <OverviewTab profile={profile!} />}
                {activeNav === "transactions" && <TransactionsTab profile={profile!} />}
                {activeNav === "alerts"       && <AlertsTab />}
                {activeNav === "compliance"   && <ComplianceTab profile={profile!} />}
                {activeNav === "settings"     && <SettingsTab />}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Mobile Bottom Tab Bar ────────────────────────────────────────── */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-20 flex border-t border-white/5"
          style={{ background: "rgba(10,15,30,0.97)", backdropFilter: "blur(20px)", paddingBottom: "env(safe-area-inset-bottom)" }}>
          {navItems.map(({ id, icon: Icon, label, badge }) => {
            const disabled = !unlocked && id !== "overview";
            const active = activeNav === id;
            return (
              <button
                key={id}
                onClick={() => { if (!disabled) setActiveNav(id); }}
                disabled={disabled}
                className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 transition-all duration-150 ${active ? "text-[#8B8EF8]" : disabled ? "text-white/15 cursor-not-allowed" : "text-white/35"}`}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {badge !== undefined && unlocked && badge > 0 && (
                    <div className="absolute -top-1 -right-1.5 w-3.5 h-3.5 rounded-full flex items-center justify-center" style={{ background: "#f43f5e" }}>
                      <span className="text-[8px] font-bold text-white">{badge}</span>
                    </div>
                  )}
                </div>
                <span className="text-[9px] font-medium">{label}</span>
                {active && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 h-0.5 w-10 rounded-full"
                    style={{ background: "#5D5FEF" }}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Protection Plan Modal */}
      <AnimatePresence>
        {showPlans && <ProtectionModal onClose={() => setShowPlans(false)} />}
      </AnimatePresence>
    </div>
  );
}
