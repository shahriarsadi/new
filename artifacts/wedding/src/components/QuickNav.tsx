import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/translations";

function NavCard({
  question,
  label,
  target,
  icon,
  index,
}: {
  question: string;
  label: string;
  target: string;
  icon: React.ReactNode;
  index: number;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px 0px" });

  const scrollTo = () => {
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.button
      ref={ref}
      onClick={scrollTo}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 + index * 0.12 }}
      whileHover={{ scale: 1.03, backgroundColor: "rgba(181,133,93,0.12)" }}
      whileTap={{ scale: 0.97 }}
      className="flex flex-col items-center gap-3 px-4 py-6 rounded-2xl border text-center w-full transition-colors"
      style={{ borderColor: "rgba(181,133,93,0.3)", background: "rgba(181,133,93,0.06)" }}
    >
      <span className="text-primary">{icon}</span>
      <span className="font-serif italic text-[15px] leading-snug" style={{ color: "rgba(246,244,240,0.7)" }}>
        {question}
      </span>
      <span className="text-[11px] tracking-[0.4em] uppercase font-sans font-semibold text-primary">
        {label} →
      </span>
    </motion.button>
  );
}

const icons = {
  venue: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  ),
  attire: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.57a1 1 0 00.99.86H6v10c0 1.1.9 2 2 2h8a2 2 0 002-2V10h2.15a1 1 0 00.99-.86l.58-3.57a2 2 0 00-1.34-2.23z" />
    </svg>
  ),
  schedule: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <line x1="8" y1="14" x2="8" y2="14" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="12" y1="14" x2="16" y2="14" />
      <line x1="8" y1="18" x2="8" y2="18" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="12" y1="18" x2="16" y2="18" />
    </svg>
  ),
};

export function QuickNav() {
  const { lang } = useLanguage();
  const T = t[lang];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px 0px" });

  const cards = [
    { question: T.q1, label: T.q1label, target: "venue",    icon: icons.venue },
    { question: T.q2, label: T.q2label, target: "attire",   icon: icons.attire },
    { question: T.q3, label: T.q3label, target: "schedule", icon: icons.schedule },
  ];

  return (
    <section className="relative z-10 w-full px-4 pb-10">
      <div className="w-full max-w-xl mx-auto">
        <motion.p
          ref={ref}
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center text-[12px] tracking-[0.45em] uppercase font-sans font-semibold mb-5"
          style={{ color: "rgba(246,244,240,0.5)" }}
        >
          {T.quickNavTitle}
        </motion.p>
        <div className="grid grid-cols-3 gap-3">
          {cards.map((card, i) => (
            <NavCard key={card.target} {...card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
