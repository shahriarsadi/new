import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/translations";

function TimelineRow({
  event,
  index,
}: {
  event: { time: string; title: string };
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 * (index % 4) }}
      className="flex flex-col md:flex-row md:items-start gap-0 w-full mb-6 md:mb-0"
      data-testid={`timeline-row-${index}`}
    >
      <div className="flex md:flex-col md:items-end md:flex-shrink-0 md:w-[42%] md:pr-5 md:pt-1 md:text-right items-center gap-3 md:gap-0 mb-1 md:mb-0 pl-10 md:pl-0">
        <span className="text-[24px] font-serif font-semibold leading-snug text-primary">
          {event.time}
        </span>
      </div>
      <div
        className="hidden md:flex flex-col items-center flex-shrink-0 relative z-10"
        style={{ width: "1.5rem" }}
      >
        <div className="w-3 h-3 rounded-full border-2 flex-shrink-0 mt-[2px]" style={{ borderColor: '#f6f4f0', backgroundColor: '#09187b' }} />
      </div>
      <div className="flex-1 md:pl-5 pb-0 pl-10 md:pb-6">
        <p className="font-serif text-[24px] font-semibold leading-snug" style={{ color: '#f6f4f0' }}>
          {event.title}
        </p>
      </div>
    </motion.div>
  );
}

export function ScheduleTimeline() {
  const { lang } = useLanguage();
  const T = t[lang];
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-40px 0px" });

  return (
    <section className="w-full py-8 px-2" data-testid="schedule-timeline">
      <motion.div
        ref={headingRef}
        initial={{ opacity: 0, y: 20 }}
        animate={headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="flex flex-col items-center mb-8"
      >
        <div className="flex items-center justify-center gap-4 mb-3">
          <div className="h-[1px] w-12 md:w-16" style={{ backgroundColor: '#f6f4f0', opacity: 0.4 }} />
          <p className="text-[24px] font-serif italic font-semibold tracking-wider uppercase text-primary">
            {T.itinerary}
          </p>
          <div className="h-[1px] w-12 md:w-16" style={{ backgroundColor: '#f6f4f0', opacity: 0.4 }} />
        </div>
        <h2 className="font-serif text-[24px] font-semibold text-center" style={{ color: '#f6f4f0' }}>
          {T.eveningToRemember}
        </h2>
      </motion.div>

      <div className="flex flex-col items-stretch w-full max-w-md mx-auto relative">
        <div
          className="hidden md:block absolute top-0 bottom-0 z-0"
          style={{ width: "1px", left: "calc(42% + 0.75rem)", backgroundColor: '#f6f4f0', opacity: 0.35 }}
          aria-hidden="true"
        />
        {T.events.map((event, index) => (
          <TimelineRow key={event.title} event={event} index={index} />
        ))}
      </div>
    </section>
  );
}
