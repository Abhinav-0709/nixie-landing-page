"use client"

import { motion } from "framer-motion"

export function FinalCta() {
  return (
    <section id="waitlist" className="relative px-6 py-28 md:px-10 md:py-44 overflow-hidden bg-background">
      {/* Technical Schematic SVG Overlay */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 0.6 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center z-0 select-none dark:opacity-30"
      >
        <svg className="w-[120%] h-[120%] min-w-[800px] min-h-[800px] text-foreground" viewBox="0 0 1000 1000" fill="none">
          {/* Subtle concentric circles */}
          <circle cx="500" cy="500" r="400" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 8" className="opacity-45" />
          <circle cx="500" cy="500" r="280" stroke="currentColor" strokeWidth="1" className="opacity-30" />
          <circle cx="500" cy="500" r="160" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 4" className="opacity-35" />
          
          {/* Axis lines */}
          <line x1="100" y1="500" x2="900" y2="500" stroke="currentColor" strokeWidth="0.75" className="opacity-35" />
          <line x1="500" y1="100" x2="500" y2="900" stroke="currentColor" strokeWidth="0.75" className="opacity-35" />
          
          {/* Diagonal guides */}
          <line x1="217" y1="217" x2="783" y2="783" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 9" className="opacity-20" />
          <line x1="783" y1="217" x2="217" y2="783" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 9" className="opacity-20" />
          
          {/* Crosshairs/Tick marks */}
          <path d="M 500,20 v 30 M 500,980 v -30 M 20,500 h 30 M 980,500 h -30" stroke="currentColor" strokeWidth="1.5" className="opacity-45" />
          
          {/* Technical blueprint texts */}
          <text x="520" y="140" className="font-mono text-[9px] uppercase tracking-[0.25em] fill-current opacity-50">CALIBRATION OFFSET: 0.12m</text>
          <text x="520" y="880" className="font-mono text-[9px] uppercase tracking-[0.25em] fill-current opacity-50">ROTATION VECTOR: [X42.1, Y-12.8]</text>
          <text x="120" y="490" className="font-mono text-[9px] uppercase tracking-[0.25em] fill-current opacity-50">NIXIE_P.01</text>
          <text x="820" y="490" className="font-mono text-[9px] uppercase tracking-[0.25em] fill-current opacity-50">SYSTEM_OK</text>
        </svg>
      </motion.div>
      
      <div className="mx-auto max-w-7xl text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-5xl text-balance text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl md:text-8xl"
        >
          The Future Of
          <br />
          Personal Desk
          <br />
          Assistants
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="mx-auto mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
        >
          An early prototype exploring what AI can feel like when it becomes a
          real object on your desk.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#action"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground px-8 py-4 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
          >
            Watch Demo
          </a>
          <a
            href="#waitlist-form"
            className="inline-flex items-center justify-center rounded-full bg-foreground px-8 py-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Join Waitlist
          </a>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          id="waitlist-form"
          className="mx-auto mt-12 flex max-w-md flex-col gap-3 sm:flex-row"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            required
            placeholder="you@email.com"
            aria-label="Email address"
            className="flex-1 rounded-full border border-border bg-card px-5 py-3 text-sm outline-none transition-colors focus:border-foreground"
          />
          <button
            type="submit"
            className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Notify Me
          </button>
        </motion.form>
      </div>
    </section>
  )
}
