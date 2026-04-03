import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import suitImg from "@assets/IMG_9908_1775237823222.webp";
import sareeImg from "@assets/PHOTO-2026-04-03-13-07-03_1775237823222.jpeg";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/translations";

interface AttireItem {
  label: string;
  color: string;
  border?: string;
}

function SwatchItem({ item }: { item: AttireItem }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="w-5 h-5 rounded-full flex-shrink-0 shadow-md"
        style={{
          backgroundColor: item.color,
          border: `1.5px solid ${item.border ?? "rgba(255,255,255,0.25)"}`,
        }}
      />
      <span className="font-serif font-semibold text-[18px] leading-snug" style={{ color: "#f6f4f0" }}>
        {item.label}
      </span>
    </div>
  );
}

function AttireColumn({
  title,
  photo,
  photoAlt,
  items,
  index,
}: {
  title: string;
  photo: string;
  photoAlt: string;
  items: AttireItem[];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.15 }}
      className="flex flex-col items-center gap-5 w-full"
    >
      <p className="text-[13px] tracking-[0.4em] uppercase font-serif font-semibold text-primary">
        {title}
      </p>
      <div className="w-full rounded-xl overflow-hidden border border-primary/25 shadow-[0_0_24px_rgba(0,0,0,0.55)]" style={{ maxHeight: "260px" }}>
        <img src={photo} alt={photoAlt} className="w-full h-full object-cover" style={{ maxHeight: "260px" }} />
      </div>
      <div className="flex flex-col gap-3 w-full px-1">
        {items.map((item) => (
          <SwatchItem key={item.label} item={item} />
        ))}
      </div>
    </motion.div>
  );
}

export function AttireSection() {
  const { lang } = useLanguage();
  const T = t[lang];
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-40px 0px" });

  const menItems: AttireItem[] = [
    { label: T.tanSuit,     color: "#C4A878" },
    { label: T.whiteShirt,  color: "#FFFFFF", border: "rgba(180,160,120,0.5)" },
    { label: T.lavenderTie, color: "#C9AEE0" },
    { label: T.brownShoes,  color: "#7B4F2E" },
  ];

  const womenItems: AttireItem[] = [
    { label: T.lavenderSaree, color: "#C9AEE0" },
  ];

  return (
    <section id="attire" className="relative z-10 w-full py-10 px-4" data-testid="attire-section">
      <div className="w-full max-w-xl mx-auto">
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center mb-8 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="h-[1px] bg-primary/40 flex-1 max-w-[80px]" />
            <p className="text-[24px] font-sans font-semibold tracking-[0.3em] uppercase text-primary">
              {T.groomSideAttire}
            </p>
            <div className="h-[1px] bg-primary/40 flex-1 max-w-[80px]" />
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-6">
          <AttireColumn
            title={T.men}
            photo={suitImg}
            photoAlt="Men's attire"
            items={menItems}
            index={0}
          />
          <AttireColumn
            title={T.women}
            photo={sareeImg}
            photoAlt="Women's attire"
            items={womenItems}
            index={1}
          />
        </div>
      </div>
    </section>
  );
}
