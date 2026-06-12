"use client"

import Image from "next/image"
import { motion } from "framer-motion"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const, // Custom easeOutExpo
    },
  },
}

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen bg-background text-foreground px-6 pt-28 pb-12 md:px-12 md:pt-36 flex flex-col justify-between overflow-hidden">
      {/* Dynamic Background SVG Outlines (Puzzle / Step outlines from the reference image) */}
      <div className="absolute inset-0 pointer-events-none opacity-30 z-0">
        <svg className="absolute w-[60%] h-[80%] right-[5%] top-[10%] text-foreground/20" viewBox="0 0 600 500" fill="none">
          <path
            d="M 120,100 H 260 A 24,24 0 0 1 284,124 V 200 A 24,24 0 0 0 308,224 H 460 A 24,24 0 0 1 484,248 V 320 A 24,24 0 0 1 460,344 H 280 A 24,24 0 0 1 256,320 V 260 A 24,24 0 0 0 232,236 H 120 A 24,24 0 0 1 96,212 V 124 A 24,24 0 0 1 120,100 Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M 220,160 H 380 A 20,20 0 0 1 400,180 V 280 A 20,20 0 0 1 380,300 H 220 A 20,20 0 0 1 200,280 V 180 A 20,20 0 0 1 220,160 Z"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        </svg>
      </div>

      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto relative z-10">
        {/* Left Column: Title and Call to Action */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-5 flex flex-col items-start"
        >
          <motion.div
            variants={itemVariants}
            className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-foreground/60"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-foreground animate-pulse" />
            Concept Prototype 001
          </motion.div>

          <motion.div variants={itemVariants} className="relative inline-block mb-8">
            {/* Top-Left Corner Bracket */}
            <span className="absolute -top-3 -left-3 w-4 h-4 border-t-2 border-l-2 border-foreground/45" />

            <h1 className="text-[3.5rem] sm:text-6xl md:text-[4.5rem] lg:text-[5.5rem] font-bold leading-[0.88] tracking-tighter uppercase text-foreground">
              The Offline<br />
              AI Desk<br />
              Assistant
            </h1>

            {/* Bottom-Right Corner Bracket */}
            <span className="absolute -bottom-3 -right-3 w-4 h-4 border-b-2 border-r-2 border-foreground/45" />
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-pretty text-lg md:text-xl text-foreground/70 leading-relaxed max-w-sm mb-8"
          >
            Voice-powered. Privacy-first. Built for your desk. A calm, tactile assistant that respects your attention and your privacy.
          </motion.p>

          <motion.a
            variants={itemVariants}
            href="#action"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-bold uppercase tracking-wider text-background transition-transform hover:scale-105"
          >
            <PlayIcon />
            Watch Demo
          </motion.a>
        </motion.div>

        {/* Right/Center Column: Showcase image with floating overlays, NO borders or container */}
        <div className="lg:col-span-7 flex justify-center relative">
          <div className="relative w-full aspect-[4/3] max-w-xl">
            {/* Main Mockup Image - floating directly, borderless */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="relative w-full h-full select-none"
            >
              <Image
                src="/image.png"
                alt="NIXIE hardware controller device render"
                fill
                priority
                className="object-contain"
              />
            </motion.div>

            {/* Overlays: Reminder Chip (Top Left) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -15, y: -10 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.7 }}
              className="absolute left-[2%] sm:left-[5%] top-[8%] sm:top-[10%] z-20 bg-background/85 backdrop-blur-md border border-foreground/10 rounded-xl p-2.5 sm:p-3 shadow-lg flex items-center gap-2 sm:gap-3 transition-transform hover:-translate-y-1"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-600 font-bold text-sm sm:text-base">
                🔔
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] sm:text-[10px] md:text-[11px] font-bold text-foreground/50 uppercase tracking-widest">REMINDER</span>
                <span className="text-[11px] sm:text-[12px] md:text-[13px] font-bold text-foreground/80">Focus timer ends in 5m</span>
              </div>
            </motion.div>

            {/* Overlays: Local Command Notification Chip (Bottom Right) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 15, y: 10 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.9 }}
              className="absolute right-[2%] sm:right-[5%] bottom-[10%] sm:bottom-[15%] z-20 bg-background/85 backdrop-blur-md border border-foreground/10 rounded-xl p-2.5 sm:p-3 shadow-lg flex items-center gap-2 sm:gap-3 transition-transform hover:-translate-y-1"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600 font-bold text-sm sm:text-base">
                🎙️
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] sm:text-[10px] md:text-[11px] font-bold text-foreground/50 uppercase tracking-widest">LOCAL COMMAND</span>
                <span className="text-[11px] sm:text-[12px] md:text-[13px] font-bold text-foreground/80">"Set timer for 15 minutes"</span>
              </div>
            </motion.div>

            {/* Overlays: Status Badge (Top Right) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 15, delay: 0.5 }}
              className="absolute right-[2%] sm:right-[5%] top-[8%] sm:top-[10%] z-20 bg-foreground/90 text-background px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[9px] sm:text-[10px] md:text-[11px] font-bold uppercase tracking-wider shadow-md flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              100% Local AI
            </motion.div>
          </div>
        </div>
      </div>

      {/* Description text placed in the right bottom of the hero section */}
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-6 items-end mt-12 mb-4 relative z-10">
        <div className="md:col-span-6" />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="md:col-span-6 flex md:justify-end"
        >
          <p className="text-[13px] leading-relaxed text-foreground/60 max-w-sm md:text-right">
            Designed for convenience and complete privacy. NIXIE process speech algorithms entirely on-device, offering instant calculations, focus sessions, and desk routines without external APIs.
          </p>
        </motion.div>
      </div>

      {/* Bottom minimalist horizontal feature bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="mx-auto w-full max-w-7xl border-t border-foreground/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/70"
      >
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-3">
          <div className="flex items-center gap-4">
            <span className="text-foreground/20 font-light">+</span>
            <span>Local Whisper AI</span>
            <span className="text-foreground/20 font-light">+</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-foreground/20 font-light">+</span>
            <span>ESP32-S3 Powered</span>
            <span className="text-foreground/20 font-light">+</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-foreground/20 font-light">+</span>
            <span>No Cloud Required</span>
            <span className="text-foreground/20 font-light">+</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-foreground/20 font-light">+</span>
            <span>Built for Productivity</span>
          </div>
        </div>

        {/* Status Indicator (Right aligned) */}
        <div className="flex items-center gap-3 text-foreground/30 font-light">
          <span>|</span>
          <span className="text-foreground animate-pulse">●</span>
        </div>
      </motion.div>
    </section>
  )
}

function PlayIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}
