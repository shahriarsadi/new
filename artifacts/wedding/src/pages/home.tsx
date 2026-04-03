import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { CountdownTimer } from "@/components/CountdownTimer";
import { ScheduleTimeline } from "@/components/ScheduleTimeline";
import { AttireSection } from "@/components/AttireSection";
import { QuickNav } from "@/components/QuickNav";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/translations";

import videoSrc from "@assets/MOnday_Final_(Families)_1775226571539.mov";
import bgVideoSrc from "@assets/Video_1775229611598.mp4";
import cardImg from "@assets/image_1775230242536.png";
import nasheedSrc from "@assets/YTDown.com_YouTube_Wedding-Muhammad-Al-Muqit-Nasheed-Lyrics_Me_1775247449002.mp3";

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

export default function Home() {
  const { lang } = useLanguage();
  const T = t[lang];

  const [videoComplete, setVideoComplete] = useState(false);
  const [muted, setMuted] = useState(true);
  const [audioMuted, setAudioMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const startBgAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;
    audio.loop = true;
    audio.play().catch(() => {});
  };

  const toggleAudioMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setAudioMuted(audio.muted);
  };

  const handleVideoEnd = () => { setVideoComplete(true); startBgAudio(); };
  const handleSkip = () => { setVideoComplete(true); startBgAudio(); };

  useEffect(() => {
    const timer = setTimeout(() => { setVideoComplete(true); startBgAudio(); }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMuted(!muted);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full bg-black">
      <audio ref={audioRef} src={nasheedSrc} preload="auto" />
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
                className="text-primary border border-primary/50 px-4 py-2 rounded-full backdrop-blur-sm transition-all text-sm font-serif" style={{ backgroundColor: 'rgba(246,244,240,0.9)' }}
              >
                {muted ? T.unmute : T.mute}
              </button>
            </div>
            <div className="absolute bottom-12 right-8 z-50">
              <button
                onClick={handleSkip}
                data-testid="skip-button"
                className="text-primary border border-primary px-8 py-3 rounded-full backdrop-blur-md transition-all uppercase tracking-widest text-sm font-serif hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(201,168,76,0.3)]" style={{ backgroundColor: 'rgba(246,244,240,0.9)' }}
              >
                {T.enter}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="invitation-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="relative w-full"
            data-testid="invitation-page"
          >
            {/* Persistent looping background video */}
            <video
              src={bgVideoSrc}
              autoPlay
              loop
              muted
              playsInline
              className="fixed inset-0 w-full h-full object-cover z-0"
            />
            {/* Dark overlay so text sections are always readable */}
            <div className="fixed inset-0 z-[1] bg-black/50 pointer-events-none" />

            {/* Persistent mute/unmute button */}
            <div className="fixed top-8 right-8 z-[60]">
              <button
                onClick={toggleAudioMute}
                className="text-primary border border-primary/50 px-4 py-2 rounded-full backdrop-blur-sm transition-all text-sm font-serif"
                style={{ backgroundColor: 'rgba(246,244,240,0.9)' }}
              >
                {audioMuted ? T.unmute : T.mute}
              </button>
            </div>

            {/* ─── SECTION 1: Card Hero ─────────────────────────────────── */}
            <section className="relative z-10 h-[100dvh] overflow-hidden">
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-start justify-center pt-4"
              >
                <img
                  src={cardImg}
                  alt="Wedding invitation card for Shahriar Sadi & Rida Hannan"
                  data-testid="invitation-card"
                  className="absolute inset-0 w-full h-full object-contain object-top drop-shadow-[0_8px_60px_rgba(0,0,0,0.7)]"
                />
              </motion.div>

              {/* Scroll cue */}
              <motion.button
                onClick={() => scrollTo("countdown")}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.4, duration: 1.4 }}
                className="absolute bottom-8 right-8 z-20 flex flex-col items-end gap-3 cursor-pointer"
                aria-label="Scroll to details"
              >
                <motion.span
                  className="text-[11px] tracking-[0.5em] uppercase font-serif text-primary"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  {T.scroll}
                </motion.span>
                <div className="relative flex items-center justify-center w-14 h-14">
                  <motion.div
                    className="absolute inset-0 rounded-full border border-primary"
                    animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                  />
                  <motion.div
                    className="absolute inset-0 rounded-full border border-primary"
                    animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.7 }}
                  />
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-sm shadow-lg"
                    style={{ background: 'rgba(246,244,240,0.9)', border: '1.5px solid #b5855d' }}
                  >
                    <motion.svg
                      width="16" height="10" viewBox="0 0 16 10" fill="none"
                      animate={{ y: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <path d="M1 1L8 8.5L15 1" stroke="#b5855d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </motion.svg>
                  </div>
                </div>
              </motion.button>
            </section>

            {/* ─── SECTION 2: Countdown ─────────────────────────────────── */}
            <section id="countdown" className="relative z-10 px-4 py-10">
              <motion.div
                variants={sectionVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                className="w-full max-w-xl mx-auto text-center"
              >
                <div className="flex items-center justify-center gap-4 mb-8">
                  <div className="h-[1px] bg-primary/40 flex-1 max-w-[80px]" />
                  <p className="text-[24px] font-sans font-bold tracking-[0.3em] uppercase text-primary">{T.theDayApproaches}</p>
                  <div className="h-[1px] bg-primary/40 flex-1 max-w-[80px]" />
                </div>
                <CountdownTimer />
              </motion.div>
            </section>

            {/* ─── Quick Nav ────────────────────────────────────────────── */}
            <QuickNav />

            {/* ─── SECTION 3: Venue & Map ───────────────────────────────── */}
            <section id="venue" className="relative z-10 px-4 py-10" data-testid="venue-section">
              <motion.div
                variants={sectionVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="w-full max-w-xl mx-auto text-center"
              >
                <div className="flex items-center justify-center gap-4 mb-8">
                  <div className="h-[1px] bg-primary/40 flex-1 max-w-[80px]" />
                  <p className="text-[24px] font-sans font-semibold tracking-[0.3em] uppercase text-primary">{T.theVenue}</p>
                  <div className="h-[1px] bg-primary/40 flex-1 max-w-[80px]" />
                </div>

                <div className="w-full mx-auto mb-6 rounded-lg overflow-hidden border border-primary/20 shadow-[0_0_30px_rgba(0,0,0,0.6)]" style={{ maxHeight: '220px' }}>
                  <img
                    src={`${import.meta.env.BASE_URL}leonards_palazzo.jpg`}
                    alt="Leonard's Palazzo venue"
                    className="w-full h-full object-cover"
                    style={{ maxHeight: '220px' }}
                  />
                </div>

                <h2 className="font-serif text-[24px] italic font-semibold mb-2" style={{ color: '#f6f4f0' }}>
                  {T.venueName}
                </h2>
                <p className="text-[18px] tracking-[0.18em] uppercase font-sans font-semibold mb-8 text-primary">
                  {T.venueAddress}
                </p>

                <div className="w-full mx-auto mb-6 rounded-lg overflow-hidden border border-primary/30 shadow-[0_0_30px_rgba(0,0,0,0.6)]">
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
                  className="inline-flex items-center gap-2 border-2 text-[24px] font-sans tracking-[0.2em] uppercase font-semibold hover:opacity-80 transition-all px-7 py-2.5 rounded-full"
                  style={{ background: 'rgba(246,244,240,0.92)', borderColor: 'rgba(181,133,93,0.4)', color: '#b5855d' }}
                >
                  {T.getDirections}
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </motion.div>
            </section>

            {/* ─── SECTION 4: Attire ────────────────────────────────────── */}
            <AttireSection />

            {/* ─── SECTION 5: Schedule ──────────────────────────────────── */}
            <section id="schedule" className="relative z-10 px-4 py-10">
              <motion.div
                variants={sectionVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                className="w-full max-w-xl mx-auto text-center mb-10"
              >
                <div className="flex items-center justify-center gap-4 mb-2">
                  <div className="h-[1px] bg-primary/40 flex-1 max-w-[80px]" />
                  <p className="text-[24px] font-sans font-semibold tracking-[0.3em] uppercase text-primary">{T.theEvening}</p>
                  <div className="h-[1px] bg-primary/40 flex-1 max-w-[80px]" />
                </div>
                <p className="text-[24px] font-sans italic font-semibold mt-2 text-primary/80">{T.eveningDate}</p>
              </motion.div>

              <ScheduleTimeline />

              {/* Monogram footer */}
              <motion.div
                variants={sectionVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="mt-16 text-center"
              >
                <div className="w-16 h-16 mx-auto border border-primary/50 rounded-full flex items-center justify-center relative">
                  <div className="absolute inset-2 border border-primary/20 rounded-full border-dashed" />
                  <span className="font-serif text-2xl text-primary italic">SR</span>
                </div>
              </motion.div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
