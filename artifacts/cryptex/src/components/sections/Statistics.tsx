import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, duration = 1800) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);

  return { count, ref };
}

const stats = [
  { value: 9.1, suffix: "B+", prefix: "$", label: "Fraud Losses Prevented", sublabel: "Across monitored institutions" },
  { value: 4800, suffix: "+", prefix: "", label: "Banks Protected", sublabel: "Across all 50 states" },
  { value: 300, suffix: "+", prefix: "", label: "Threat Signatures", sublabel: "Updated continuously" },
  { value: 99.98, suffix: "%", prefix: "", label: "Detection Accuracy", sublabel: "Over the last 12 months" },
];

function StatItem({ value, suffix, prefix, label, sublabel, index }: typeof stats[0] & { index: number }) {
  const isDecimal = !Number.isInteger(value);
  const intPart = Math.floor(value);
  const { count, ref } = useCountUp(intPart);

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="text-center"
    >
      <div className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight mb-1.5 lg:mb-2"
        style={{ background: "linear-gradient(135deg, #fff 60%, rgba(255,255,255,0.5))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        {prefix}{isDecimal ? `${count}.${String(value).split(".")[1]}` : count.toLocaleString()}{suffix}
      </div>
      <div className="text-white font-medium text-sm lg:text-base mb-0.5 lg:mb-1">{label}</div>
      <div className="text-white/40 text-xs lg:text-sm">{sublabel}</div>
    </motion.div>
  );
}

export default function Statistics() {
  return (
    <section className="py-12 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ background: "rgba(15,23,42,0.5)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] blur-[100px] opacity-20"
          style={{ background: "radial-gradient(ellipse, #5D5FEF, transparent)" }} />
      </div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 lg:mb-16"
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-white tracking-tight mb-3 lg:mb-4">
            Numbers the FDIC stands behind
          </h2>
          <p className="text-white/50 text-sm lg:text-lg max-w-xl mx-auto hidden sm:block">
            Every metric is backed by federal oversight and independently audited.
          </p>
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6">
          {stats.map((s, i) => <StatItem key={s.label} {...s} index={i} />)}
        </div>
      </div>
    </section>
  );
}
