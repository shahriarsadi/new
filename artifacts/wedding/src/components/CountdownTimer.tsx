import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function CountdownTimer() {
  const targetDate = new Date('2025-07-13T18:00:00-04:00').getTime();

  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="flex justify-center gap-4 my-8" data-testid="countdown-timer">
      {timeUnits.map((unit, index) => (
        <div key={unit.label} className="flex flex-col items-center">
          <div className="relative w-16 h-20 md:w-20 md:h-24 bg-background border-2 border-primary rounded overflow-hidden flex items-center justify-center shadow-lg">
            <div className="absolute inset-0 bg-primary/10"></div>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={unit.value}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-3xl md:text-4xl font-serif text-primary"
              >
                {unit.value.toString().padStart(2, '0')}
              </motion.span>
            </AnimatePresence>
            {/* Horizontal line effect in middle of flip box */}
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-primary/30 -translate-y-1/2"></div>
          </div>
          <span className="mt-3 text-xs tracking-widest uppercase text-foreground/80 font-serif">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
