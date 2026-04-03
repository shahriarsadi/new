import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { t } from '@/translations';

export function CountdownTimer() {
  const { lang } = useLanguage();
  const T = t[lang];

  const targetDate = new Date('2026-07-13T18:00:00-04:00').getTime();

  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;
    if (difference <= 0) return null;
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) {
    return (
      <div className="flex flex-col items-center gap-4 my-8" data-testid="countdown-timer">
        <p className="font-serif text-primary text-xl md:text-2xl italic text-center font-semibold">
          {T.celebrationArrived}
        </p>
        <p className="text-[#f6f4f0] text-sm tracking-widest text-center uppercase font-serif font-medium">
          {T.blessedDay}
        </p>
      </div>
    );
  }

  const timeUnits = [
    { label: T.days,    value: timeLeft.days },
    { label: T.hours,   value: timeLeft.hours },
    { label: T.minutes, value: timeLeft.minutes },
    { label: T.seconds, value: timeLeft.seconds },
  ];

  return (
    <div className="flex justify-center gap-4 my-8" data-testid="countdown-timer">
      {timeUnits.map((unit) => (
        <div key={unit.label} className="flex flex-col items-center">
          <div className="relative w-16 h-20 md:w-20 md:h-24 border-2 border-primary rounded overflow-hidden flex items-center justify-center shadow-lg" style={{ backgroundColor: '#f6f4f0' }}>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={unit.value}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="font-serif font-semibold text-primary"
                style={{ fontSize: '24px' }}
              >
                {unit.value.toString().padStart(2, '0')}
              </motion.span>
            </AnimatePresence>
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-primary/20 -translate-y-1/2" />
          </div>
          <span className="mt-3 text-[12px] tracking-widest uppercase font-serif font-medium" style={{ color: '#f6f4f0' }}>
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
