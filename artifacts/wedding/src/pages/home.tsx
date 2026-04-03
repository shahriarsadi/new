import { useState, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { CountdownTimer } from "@/components/CountdownTimer";

import videoSrc from "@assets/MOnday_Final_(Families)_1775226571539.mov";
import inviteImg from "@assets/IMG_9912_1775226571539.png";

export default function Home() {
  const [videoComplete, setVideoComplete] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleVideoEnd = () => {
    setVideoComplete(true);
  };

  const handleSkip = () => {
    setVideoComplete(true);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMuted(!muted);
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      },
    },
  };

  const staggerItem: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <div className="min-h-[100dvh] w-full bg-background overflow-hidden relative">
      <AnimatePresence mode="wait">
        {!videoComplete ? (
          <motion.div
            key="video-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center"
            data-testid="video-intro"
          >
            <video
              ref={videoRef}
              src={videoSrc}
              autoPlay
              playsInline
              muted={muted}
              onEnded={handleVideoEnd}
              className="w-full h-full object-cover"
            />
            
            <div className="absolute top-8 right-8 z-50">
              <button
                onClick={toggleMute}
                className="bg-black/40 hover:bg-black/60 text-primary border border-primary/50 px-4 py-2 rounded-full backdrop-blur-sm transition-all text-sm font-serif"
              >
                {muted ? "Unmute" : "Mute"}
              </button>
            </div>

            <div className="absolute bottom-12 left-0 right-0 flex justify-center z-50">
              <button
                onClick={handleSkip}
                data-testid="skip-button"
                className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary px-8 py-3 rounded-full backdrop-blur-md transition-all uppercase tracking-widest text-sm font-serif hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(201,168,76,0.3)]"
              >
                Enter
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="invitation-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="relative min-h-[100dvh] w-full flex justify-center items-center py-12 px-4 bg-pattern"
            data-testid="invitation-page"
          >
            <div className="w-full max-w-2xl bg-background/95 backdrop-blur-sm arch-frame text-center shadow-2xl relative overflow-hidden">
              
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="show"
                className="flex flex-col items-center z-10 relative"
              >
                {/* Bismillah */}
                <motion.div variants={staggerItem} className="mb-6 mt-4">
                  <p className="text-primary italic font-serif text-lg md:text-xl">
                    "In the name of Allah, the Most Gracious, the Most Merciful"
                  </p>
                  <svg className="w-32 h-16 md:w-40 md:h-20 mx-auto mt-4 fill-primary" viewBox="0 0 100 50">
                    <path d="M10,30 Q20,10 30,30 T50,30 T70,30 T90,30" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" />
                    {/* Simplified decorative bismillah representation */}
                    <text x="50" y="30" fontSize="20" textAnchor="middle" fill="currentColor" className="font-serif">بسم الله الرحمن الرحيم</text>
                  </svg>
                </motion.div>

                {/* Parents */}
                <motion.div variants={staggerItem} className="mb-8 text-foreground/90">
                  <p className="text-lg md:text-xl font-light">Nurul Islam (Rulen) & Ferdoushi Islam (Rujy)</p>
                  <p className="my-2 text-sm md:text-base italic">Request the honor of your presence and prayers at the</p>
                  <p className="text-lg md:text-xl font-light">Wedding Reception (Walima) of their beloved son</p>
                </motion.div>

                {/* Names */}
                <motion.div variants={staggerItem} className="my-8" data-testid="couple-names">
                  <h1 className="text-5xl md:text-7xl font-serif text-gold-shimmer leading-tight py-2">
                    Shahriar Sadi
                  </h1>
                  <span className="text-3xl md:text-4xl font-serif text-primary mx-4">&</span>
                  <h1 className="text-5xl md:text-7xl font-serif text-gold-shimmer leading-tight py-2">
                    Rida Hannan
                  </h1>
                  <p className="mt-6 text-sm md:text-base italic text-foreground/80">
                    beloved daughter of Anwarul Hannan & Humyra Jaigirdar
                  </p>
                </motion.div>

                {/* RSVP */}
                <motion.div variants={staggerItem} className="my-6">
                  <p className="text-sm md:text-base">
                    kindly RSVP by calling{" "}
                    <a href="tel:7183108002" className="text-primary hover:text-foreground transition-colors border-b border-primary/50 hover:border-foreground font-serif">
                      (718) 310-8002
                    </a>
                    {" "}by June 25th
                  </p>
                </motion.div>

                {/* Date & Time */}
                <motion.div variants={staggerItem} className="my-8 w-full max-w-xs mx-auto">
                  <div className="flex items-center justify-center gap-4 mb-2">
                    <div className="h-[1px] bg-primary/40 flex-1"></div>
                    <p className="tracking-[0.2em] md:tracking-[0.3em] font-serif text-primary text-sm md:text-base">MONDAY</p>
                    <div className="h-[1px] bg-primary/40 flex-1"></div>
                  </div>
                  <div className="flex items-center justify-center gap-4">
                    <p className="tracking-widest font-serif text-lg md:text-xl">JULY</p>
                    <div className="w-[1px] h-6 bg-primary/60"></div>
                    <p className="font-serif text-3xl md:text-4xl text-primary">13</p>
                    <div className="w-[1px] h-6 bg-primary/60"></div>
                    <p className="tracking-widest font-serif text-lg md:text-xl">6 PM</p>
                  </div>
                  <div className="h-[1px] bg-primary/40 w-full mt-2"></div>
                </motion.div>

                {/* Venue Section */}
                <motion.div variants={staggerItem} className="my-8 flex flex-col items-center" data-testid="venue-section">
                  <div className="w-48 h-48 md:w-64 md:h-64 mb-6 relative">
                    <div className="absolute inset-0 border border-primary/30 rounded-full scale-110"></div>
                    <img 
                      src={inviteImg} 
                      alt="Venue illustration" 
                      className="w-full h-full object-contain rounded-full shadow-[0_0_30px_rgba(201,168,76,0.15)] opacity-90 sepia-[0.3] hue-rotate-[15deg]"
                    />
                  </div>
                  
                  <h2 className="font-serif text-2xl md:text-3xl text-primary italic mb-2">
                    Leonard's Palazzo
                  </h2>
                  <p className="text-xs md:text-sm tracking-widest text-foreground/80 mb-4 max-w-xs mx-auto leading-relaxed">
                    555 NORTHERN BLVD, GREAT NECK, NEW YORK 11021
                  </p>

                  <div className="w-full max-w-md mx-auto mb-4 rounded-lg overflow-hidden border-2 border-primary/60 shadow-[0_0_20px_rgba(201,168,76,0.2)]">
                    <iframe
                      title="Leonard's Palazzo location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3017.8!2d-73.7327!3d40.7957!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c28082f8c6bb4b%3A0x6e0e6b1f5f9f7e2f!2s555%20Northern%20Blvd%2C%20Great%20Neck%2C%20NY%2011021!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
                      width="100%"
                      height="220"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      data-testid="venue-map"
                    />
                  </div>

                  <a
                    href="https://maps.google.com/?q=555+Northern+Blvd,+Great+Neck,+NY+11021"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="directions-link"
                    className="inline-flex items-center gap-2 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all px-6 py-2 rounded-full text-sm font-serif tracking-widest uppercase mb-6"
                  >
                    Get Directions
                  </a>
                </motion.div>

                {/* Countdown */}
                <motion.div variants={staggerItem} className="w-full mb-8">
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="h-[1px] bg-primary/30 w-16"></div>
                    <p className="text-xs font-serif italic text-primary/80">The countdown begins</p>
                    <div className="h-[1px] bg-primary/30 w-16"></div>
                  </div>
                  <CountdownTimer />
                </motion.div>

                {/* Monogram */}
                <motion.div variants={staggerItem} className="mt-8 mb-4">
                  <div className="w-16 h-16 md:w-20 md:h-20 mx-auto border border-primary rounded-full flex items-center justify-center relative">
                    <div className="absolute inset-2 border border-primary/40 rounded-full border-dashed"></div>
                    <span className="font-serif text-2xl md:text-3xl text-primary mt-1">SR</span>
                    <svg className="absolute -top-3 -right-3 w-6 h-6 text-primary/60" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C12 6.6 17.4 12 24 12C17.4 12 12 17.4 12 24C12 17.4 6.6 12 0 12C6.6 12 12 6.6 12 0Z" />
                    </svg>
                    <svg className="absolute -bottom-3 -left-3 w-4 h-4 text-primary/60" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C12 6.6 17.4 12 24 12C17.4 12 12 17.4 12 24C12 17.4 6.6 12 0 12C6.6 12 12 6.6 12 0Z" />
                    </svg>
                  </div>
                </motion.div>

              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
