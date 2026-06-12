"use client"

import { motion } from "framer-motion"

const demos = [
  {
    index: "01",
    category: "TIMER",
    command: "Set a timer for 10 minutes",
    status: "10:00 • counting",
  },
  {
    index: "02",
    category: "REMINDER",
    command: "Remind me to call mom at 5 PM",
    status: "Reminder queued • 17:00",
  },
  {
    index: "03",
    category: "PLOT",
    command: "Graph y = x²",
    status: "Parabola rendered • dashboard",
  },
  {
    index: "04",
    category: "FOCUS",
    command: "Start a Pomodoro session",
    status: "25:00 focus - 5:00 break",
  },
]

export function SeeItInAction() {
  return (
    <section id="action" className="px-6 py-20 md:px-12 md:py-32 bg-[#0A0A0A] text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header Metadata */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-12 text-[9px] font-bold uppercase tracking-[0.3em] text-white/40">
          <span>03 — EXPERIENCE</span>
          <span>SEE IT IN ACTION</span>
        </div>

        {/* Main Header split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-[4.5rem] font-bold leading-[0.9] tracking-tighter uppercase text-white">
              SEE IT.<br />
              HEAR IT.<br />
              LIVE WITH IT.
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between h-full pt-2 sm:pt-4"
          >
            <p className="text-white/75 text-sm sm:text-base leading-relaxed mb-6 max-w-md">
              You press once. You speak. A small light pulses. A second later, the answer is on your desk — not on a screen across the room, not in a cloud you can't see.
            </p>
            <div className="text-white/40 text-[9px] font-bold uppercase tracking-[0.2em] flex items-center gap-2">
              <span className="text-white/30">↳</span> FOUR COMMON THINGS PEOPLE ASK NIXIE
            </div>
          </motion.div>
        </div>

        {/* Tabular Rows List */}
        <div className="border-t border-white/10 flex flex-col">
          {demos.map((demo, index) => (
            <motion.div
              key={demo.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
              className="border-b border-white/10 py-6 md:py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:bg-white/[0.02] transition-colors px-2 rounded-sm"
            >
              {/* Left Group */}
              <div className="flex flex-1 items-center gap-6 sm:gap-12 md:gap-16">
                {/* Index */}
                <span className="font-mono text-[10px] text-white/30 w-6">
                  {demo.index}
                </span>
                
                {/* Category tag */}
                <span className="font-mono text-[10px] text-white/30 tracking-[0.25em] w-20 hidden sm:inline-block">
                  {demo.category}
                </span>

                {/* Command text */}
                <span className="text-base sm:text-lg lg:text-xl font-bold uppercase tracking-tight text-white flex-1">
                  • {demo.command}
                </span>
              </div>

              {/* Status outcome */}
              <span className="font-mono text-[10px] text-white/50 tracking-wide md:text-right md:w-56 pl-8 md:pl-0 flex items-center gap-1.5">
                <span className="text-white/20">↳</span> {demo.status}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
