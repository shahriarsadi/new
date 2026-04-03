import { useState, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { CountdownTimer } from "@/components/CountdownTimer";
import { ScheduleTimeline } from "@/components/ScheduleTimeline";

import videoSrc from "@assets/MOnday_Final_(Families)_1775226571539.mov";
import bgVideoSrc from "@assets/Video_1775229611598.mp4";
import inviteImg from "@assets/IMG_9912_1775226571539.png";

const Divider = ({ className = "" }: { className?: string }) => (
  <motion.div variants={staggerItem} className={`w-full flex items-center justify-center gap-4 my-6 ${className}`}>
    <motion.div 
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="h-[1px] bg-gradient-to-r from-transparent via-[#8B6400]/60 to-[#8B6400]/60 flex-1 max-w-[150px] md:max-w-[200px] origin-right"
    ></motion.div>
    <svg className="w-4 h-4 text-[#8B6400] opacity-80" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
    </svg>
    <motion.div 
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="h-[1px] bg-gradient-to-l from-transparent via-[#8B6400]/60 to-[#8B6400]/60 flex-1 max-w-[150px] md:max-w-[200px] origin-left"
    ></motion.div>
  </motion.div>
);

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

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
        staggerChildren: 0.2,
        delayChildren: 0.4,
      },
    },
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
            className="relative min-h-[100dvh] w-full flex justify-center items-start px-4 py-12 overflow-x-hidden"
            data-testid="invitation-page"
          >
            {/* Looping background video — full 11 seconds */}
            <video
              src={bgVideoSrc}
              autoPlay
              loop
              muted
              playsInline
              className="fixed inset-0 w-full h-full object-cover z-0"
            />

            {/* Cream invitation card */}
            <div className="cream-card relative z-10 w-full max-w-2xl mx-auto text-center rounded-sm shadow-[0_8px_60px_rgba(0,0,0,0.5)] px-8 md:px-12 py-8" style={{ backgroundColor: 'hsl(38, 40%, 95%)' }}>
              
              {/* Decorative Arch */}
              <div className="absolute top-0 left-0 w-full h-24 md:h-32 overflow-hidden rounded-t-sm pointer-events-none" aria-hidden="true">
                <div className="absolute top-[-80%] left-[-10%] w-[120%] h-[150%] bg-[#1B2A4A] rounded-[50%] border-b-[4px] border-[#8B6400] flex items-end justify-center pb-1">
                  <div className="w-full h-12 opacity-40 bg-repeat bg-bottom" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M10 0L20 10L10 20L0 10Z\' fill=\'none\' stroke=\'%238B6400\' stroke-width=\'1\'/%3E%3Ccircle cx=\'10\' cy=\'10\' r=\'1.5\' fill=\'%238B6400\'/%3E%3C/svg%3E")' }}></div>
                </div>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="show"
                className="flex flex-col items-center w-full pt-16 md:pt-20"
              >
                {/* Bismillah */}
                <motion.div variants={staggerItem} className="mb-6">
                  <p className="text-[#8B6400] italic font-serif text-sm md:text-base tracking-wide opacity-90">
                    "In the name of Allah, the Most Gracious, the Most Merciful"
                  </p>
                  <svg className="w-32 h-16 mx-auto mt-2 fill-[#8B6400]/90" viewBox="0 0 100 50">
                    <path d="M10,30 Q20,10 30,30 T50,30 T70,30 T90,30" stroke="currentColor" fill="none" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
                    <text x="50" y="30" fontSize="18" textAnchor="middle" fill="currentColor" className="font-serif">بسم الله الرحمن الرحيم</text>
                  </svg>
                </motion.div>

                {/* Parents */}
                <motion.div variants={staggerItem} className="mb-6 text-[#1B2A4A] max-w-lg mx-auto">
                  <p className="text-base font-medium tracking-wide uppercase font-serif mb-2">Nurul Islam (Rulen) <span className="mx-1 text-xs lowercase italic font-normal">&</span> Ferdoushi Islam (Rujy)</p>
                  <p className="my-1 text-sm italic font-sans leading-relaxed text-[#1B2A4A]/80">Request the honor of your presence and prayers at the</p>
                  <p className="text-base font-medium tracking-wide uppercase font-serif mt-2">Wedding Reception (Walima) <br/><span className="text-xs lowercase italic font-sans normal-case tracking-normal text-[#1B2A4A]/80">of their beloved son</span></p>
                </motion.div>

                <Divider className="my-4" />

                {/* Names */}
                <motion.div variants={staggerItem} className="my-8 w-full flex flex-col items-center" data-testid="couple-names">
                  <motion.h1 
                    animate={{ opacity: [0.8, 1, 0.8], textShadow: ["0 0 0px rgba(139,100,0,0)", "0 0 15px rgba(139,100,0,0.5)", "0 0 0px rgba(139,100,0,0)"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-[#8B6400] leading-[1.2] w-full text-center tracking-wide"
                  >
                    Shahriar Sadi
                  </motion.h1>
                  <div className="my-3 flex items-center justify-center w-full">
                    <span className="text-2xl md:text-3xl font-serif text-[#8B6400] mx-4 italic">&</span>
                  </div>
                  <motion.h1 
                    animate={{ opacity: [0.8, 1, 0.8], textShadow: ["0 0 0px rgba(139,100,0,0)", "0 0 15px rgba(139,100,0,0.5)", "0 0 0px rgba(139,100,0,0)"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-[#8B6400] leading-[1.2] w-full text-center tracking-wide"
                  >
                    Rida Hannan
                  </motion.h1>
                  <p className="mt-6 text-sm italic font-sans text-[#1B2A4A]/80 max-w-md mx-auto">
                    beloved daughter of <br/>
                    <span className="font-serif not-italic text-sm md:text-base font-medium text-[#1B2A4A] mt-1 block tracking-wide">Anwarul Hannan & Humyra Jaigirdar</span>
                  </p>
                </motion.div>

                <Divider className="my-4" />

                {/* Date & Time */}
                <motion.div variants={staggerItem} className="my-6 w-full max-w-xs mx-auto">
                  <div className="flex flex-col items-center justify-center p-4">
                    <p className="tracking-[0.2em] font-sans text-[#1B2A4A] text-xs font-semibold uppercase mb-2">Monday</p>
                    
                    <div className="flex items-center justify-center gap-4 w-full mb-2">
                      <p className="tracking-wider font-serif text-sm md:text-base text-[#1B2A4A] uppercase font-semibold">July</p>
                      <div className="h-6 w-[1px] bg-[#8B6400]/40"></div>
                      <motion.p 
                        initial={{ rotateX: 90 }}
                        whileInView={{ rotateX: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className="font-serif text-3xl md:text-4xl text-[#8B6400] font-medium"
                      >
                        13
                      </motion.p>
                      <div className="h-6 w-[1px] bg-[#8B6400]/40"></div>
                      <p className="tracking-wider font-serif text-sm md:text-base text-[#1B2A4A] uppercase font-semibold">6 PM</p>
                    </div>
                    
                    <p className="tracking-[0.2em] font-sans text-[#1B2A4A] text-xs font-semibold uppercase">2026</p>
                  </div>
                </motion.div>

                {/* Venue Section */}
                <motion.div variants={staggerItem} className="my-6 flex flex-col items-center w-full" data-testid="venue-section">
                  <div className="w-32 h-32 md:w-40 md:h-40 mb-6 relative">
                    <div className="absolute inset-0 border-[1px] border-[#8B6400]/40 rounded-full scale-[1.10]"></div>
                    <div className="absolute inset-0 border-[1px] border-[#8B6400]/20 rounded-full scale-[1.05] border-dashed"></div>
                    <img 
                      src={inviteImg} 
                      alt="Venue illustration" 
                      className="w-full h-full object-contain rounded-full opacity-90 sepia-[0.3] hue-rotate-[5deg]"
                    />
                  </div>
                  
                  <h2 className="font-serif text-2xl md:text-3xl text-[#8B6400] italic mb-3">
                    Leonard's Palazzo
                  </h2>
                  <p className="text-xs md:text-sm tracking-[0.15em] text-[#1B2A4A] mb-6 max-w-sm mx-auto leading-relaxed uppercase font-sans font-medium">
                    555 Northern Blvd <br/>
                    Great Neck, New York 11021
                  </p>

                  <div className="w-full max-w-lg mx-auto mb-6 overflow-hidden border border-[#8B6400]/20 p-1 bg-[#8B6400]/5">
                    <iframe
                      title="Leonard's Palazzo location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3017.8!2d-73.7327!3d40.7957!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c28082f8c6bb4b%3A0x6e0e6b1f5f9f7e2f!2s555%20Northern%20Blvd%2C%20Great%20Neck%2C%20NY%2011021!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
                      width="100%"
                      height="200"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      data-testid="venue-map"
                      className="opacity-90 grayscale-[30%] contrast-[105%]"
                    />
                  </div>

                  <a
                    href="https://maps.google.com/?q=555+Northern+Blvd,+Great+Neck,+NY+11021"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="directions-link"
                    className="group inline-flex items-center gap-2 text-[#8B6400] hover:text-[#1B2A4A] transition-colors text-xs font-sans tracking-[0.15em] uppercase font-semibold border-b border-[#8B6400]/30 hover:border-[#1B2A4A] pb-1"
                  >
                    <span>Get Directions</span>
                    <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </motion.div>

                {/* RSVP */}
                <motion.div variants={staggerItem} className="my-6">
                  <p className="text-xs md:text-sm font-sans tracking-wider text-[#1B2A4A] font-medium">
                    Kindly RSVP by calling{" "}
                    <a href="tel:7183108002" className="text-[#3A5B8C] hover:text-[#1B2A4A] transition-colors font-serif italic text-sm md:text-base mx-1 font-semibold">
                      (718) 310-8002
                    </a>
                    {" "}by June 25th
                  </p>
                </motion.div>

                <Divider className="my-4" />

                {/* Countdown */}
                <motion.div variants={staggerItem} className="w-full my-8">
                  <CountdownTimer />
                </motion.div>

                {/* Evening Schedule teaser */}
                <motion.div variants={staggerItem} className="my-8">
                  <a
                    href="#schedule"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("schedule")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="group flex flex-col items-center gap-3 text-[#8B6400]/80 hover:text-[#8B6400] transition-colors cursor-pointer"
                  >
                    <span className="text-xs font-sans tracking-[0.2em] uppercase font-semibold">View Evening Schedule</span>
                    <motion.div
                      animate={{ y: [0, 5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className="w-6 h-10 border border-[#8B6400]/40 rounded-full flex justify-center p-1 group-hover:border-[#8B6400] transition-colors"
                    >
                      <div className="w-1 h-1.5 bg-[#8B6400]/60 rounded-full mt-1"></div>
                    </motion.div>
                  </a>
                </motion.div>

                {/* Evening Schedule Timeline */}
                <motion.div variants={staggerItem} className="w-full pt-8 pb-12" id="schedule">
                  <ScheduleTimeline />
                </motion.div>

                {/* Monogram / Footer */}
                <motion.div variants={staggerItem} className="mt-8 mb-4 relative pb-10">
                  <div className="w-16 h-16 mx-auto flex items-center justify-center relative">
                    <span className="font-serif text-3xl text-[#8B6400] mt-1 italic">SR</span>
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
