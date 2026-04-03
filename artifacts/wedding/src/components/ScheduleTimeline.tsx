import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const events = [
  {
    time: "6:00 PM",
    title: "Welcome Drinks",
    description:
      "Arrive, settle in, and raise a glass. The evening begins with a warm welcome as guests gather.",
  },
  {
    time: "6:30 – 7:30 PM",
    title: "Cocktail Hour",
    description:
      "Begin the evening with fine appetizers and warm conversation. The cocktail area closes promptly at 7:30 PM.",
  },
  {
    time: "7:30 – 7:45 PM",
    title: "Guest Seating",
    description:
      "Doors open to the main hall. Guests find their places for an evening to remember.",
  },
  {
    time: "7:45 – 8:00 PM",
    title: "Grand Entrances",
    description:
      "A procession of loved ones — those who shaped this union — make their way to the celebration.",
  },
  {
    time: "8:00 – 8:20 PM",
    title: "Speeches",
    description:
      "Heartfelt words from family and friends who have witnessed this journey.",
  },
  {
    time: "8:20 – 8:30 PM",
    title: "Dua",
    description:
      "A moment of communal prayer and blessings for the couple, leading into the Maghrib prayer.",
  },
  {
    time: "8:30 – 9:00 PM",
    title: "Prayer Break",
    description:
      "The music pauses as guests observe Maghrib. A sacred pause in a joyful evening.",
  },
  {
    time: "9:00 – 10:00 PM",
    title: "Dinner & Photos",
    description:
      "A plated dinner is served. The MC will call each table to join the couple for a cherished photo.",
  },
  {
    time: "10:00 – 10:25 PM",
    title: "Celebration Games",
    description:
      "The energy rises — scavenger hunts and surprises as dinner continues.",
  },
  {
    time: "10:25 – 10:30 PM",
    title: "Cake Cutting",
    description: "A sweet transition. The couple marks the moment together.",
  },
  {
    time: "10:30 – 11:30 PM",
    title: "Dancing & Dessert",
    description:
      "The dance floor opens and dessert finds its way to every table. Let the night carry you.",
  },
  {
    time: "11:30 PM",
    title: "Until We Meet Again",
    description:
      "As the evening draws to a close, carry with you the warmth of this night and the joy of what began here.",
  },
];

function TimelineRow({
  event,
  index,
}: {
  event: (typeof events)[0];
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
        <span className="text-sm md:text-base font-serif text-primary/80 leading-snug">
          {event.time}
        </span>
      </div>

      <div
        className="hidden md:flex flex-col items-center flex-shrink-0 relative z-10"
        style={{ width: "1.5rem" }}
      >
        <div className="w-3 h-3 rounded-full border-2 border-primary bg-background shadow-[0_0_8px_rgba(201,168,76,0.5)] flex-shrink-0 mt-[2px]" />
      </div>

      <div className="flex-1 md:pl-5 pb-0 pl-10 md:pb-6">
        <p className="font-serif text-base md:text-lg text-primary font-semibold leading-snug mb-1">
          {event.title}
        </p>
        <p className="text-sm md:text-base font-sans text-foreground/70 leading-relaxed">
          {event.description}
        </p>
      </div>
    </motion.div>
  );
}

export function ScheduleTimeline() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-40px 0px" });

  return (
    <section
      className="w-full py-8 px-2"
      data-testid="schedule-timeline"
    >
      <motion.div
        ref={headingRef}
        initial={{ opacity: 0, y: 20 }}
        animate={headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="flex flex-col items-center mb-8"
      >
        <div className="flex items-center justify-center gap-4 mb-3">
          <div className="h-[1px] bg-primary/30 w-12 md:w-16" />
          <p className="text-sm font-serif italic text-primary/70 tracking-wider uppercase">
            Evening Schedule
          </p>
          <div className="h-[1px] bg-primary/30 w-12 md:w-16" />
        </div>
        <h2 className="font-serif text-xl md:text-2xl text-primary text-center">
          An Evening to Remember
        </h2>
      </motion.div>

      <div className="flex flex-col items-stretch w-full max-w-md mx-auto relative">
        <div
          className="hidden md:block absolute top-0 bottom-0 z-0 bg-primary/40"
          style={{
            width: "1px",
            left: "calc(42% + 0.75rem)",
          }}
          aria-hidden="true"
        />

        {events.map((event, index) => (
          <TimelineRow
            key={event.title}
            event={event}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
