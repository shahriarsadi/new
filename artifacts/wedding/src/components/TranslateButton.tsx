import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export function TranslateButton() {
  const { lang, toggle } = useLanguage();

  const handleClick = () => {
    toggle();
    if (lang === "en") {
      setTimeout(() => {
        document.getElementById("countdown")?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed left-4 bottom-8 z-[60] flex items-center gap-1.5 px-3 py-2 rounded-full backdrop-blur-md transition-colors"
      style={{
        background: "rgba(181,133,93,0.12)",
        border: "1px solid rgba(181,133,93,0.4)",
      }}
      aria-label="Toggle language"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b5855d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
      <span className="text-[11px] font-sans font-semibold tracking-wider text-primary">
        {lang === "en" ? "বাং" : "EN"}
      </span>
    </motion.button>
  );
}
