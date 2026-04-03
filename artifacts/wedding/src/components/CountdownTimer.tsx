import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function CountdownTimer() {
  const targetDate = new Date('2026-07-13T18:00:00-04:00').getTime();

  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return null;
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) {
    return (
      <div className="flex flex-col items-center gap-4 my-8" data-testid="countdown-timer">
        <p className="font-serif text-primary text-xl md:text-2xl italic text-center">
          The celebration has arrived!
        </p>
        <p className="text-foreground/70 text-sm tracking-widest text-center uppercase font-serif">
          July 13, 2026 &mdash; A blessed day
        </p>
      </div>
    );
  }

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="flex justify-center gap-4 my-8" data-testid="countdown-timer">
      {timeUnits.map((unit) => (
        <div key={unit.label} className="flex flex-col items-center">
          <div className="relative w-16 h-20 md:w-20 md:h-24 bg-[#09187b] border-2 border-primary rounded overflow-hidden flex items-center justify-center shadow-lg">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={unit.value}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="font-serif text-primary"
                style={{ fontSize: '24px' }}
              >
                {unit.value.toString().padStart(2, '0')}
              </motion.span>
            </AnimatePresence>
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-primary/30 -translate-y-1/2"></div>
          </div>
          <span className="mt-3 text-[24px] tracking-widest uppercase text-primary/80 font-serif">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
