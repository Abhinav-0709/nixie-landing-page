"use client"

import { motion } from "framer-motion"

const capabilities = [
  {
    index: "01",
    title: "Voice Commands",
    body: "Speak naturally. NIXIE listens only when you press.",
  },
  {
    index: "02",
    title: "Timers & Reminders",
    body: "Quick countdowns and scheduled nudges, always visible on the OLED.",
  },
  {
    index: "03",
    title: "Pomodoro & Focus",
    body: "Structured work sessions with a soft chime when the cycle ends.",
  },
  {
    index: "04",
    title: "Math & Graphing",
    body: "Solve expressions and plot functions, rendered to the companion dashboard.",
  },
  {
    index: "05",
    title: "Web Dashboard",
    body: "A minimal browser view for richer outputs — graphs, history, settings.",
  },
]

export function BuiltForProductivity() {
  return (
    <section id="features" className="px-6 py-20 md:px-12 md:py-32 bg-background text-foreground border-t border-foreground/10">
      <div className="mx-auto max-w-7xl">
        {/* Header Metadata */}
        <div className="flex items-center justify-between border-b border-foreground/10 pb-6 mb-12 text-[9px] font-bold uppercase tracking-[0.3em] text-foreground/40">
          <span>§ 04 — CAPABILITY</span>
          <span>BUILT FOR PRODUCTIVITY</span>
        </div>

        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl lg:text-[4.5rem] font-bold leading-[0.9] tracking-tighter uppercase text-foreground mb-16 max-w-5xl"
        >
          QUIET.<br />
          USEFUL.<br />
          ALWAYS WITHIN REACH.
        </motion.h2>

        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Brief summary text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lg:col-span-4"
          >
            <p className="text-foreground/75 text-sm sm:text-base leading-relaxed max-w-xs pt-2">
              Not a feature list. A small set of things, done well, in a form factor you don&apos;t have to think about.
            </p>
          </motion.div>

          {/* Right Column: Dynamic Capability Rows */}
          <div className="lg:col-span-8 border-t border-foreground/10 flex flex-col">
            {capabilities.map((cap, index) => (
              <motion.div
                key={cap.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
                className="border-b border-foreground/10 py-6 md:py-8 flex items-start gap-4 sm:gap-6 group hover:bg-foreground/[0.01] transition-colors px-2 rounded-sm"
              >
                {/* Index */}
                <span className="font-mono text-[10px] text-foreground/30 w-8 pt-1.5">
                  {cap.index}
                </span>

                {/* Title */}
                <span className="text-lg sm:text-xl font-bold tracking-tight text-foreground w-1/3 sm:w-1/2">
                  {cap.title}
                </span>

                {/* Description Body */}
                <span className="text-xs sm:text-sm text-foreground/60 leading-relaxed flex-1">
                  {cap.body}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
