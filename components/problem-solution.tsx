"use client"

import { motion } from "framer-motion"

export function ProblemSolution() {
  const today = ["Always listening", "Cloud dependent", "Subscription driven", "Hidden processing"]
  const nixie = ["Push-to-talk", "Local processing", "No subscriptions", "Full user control"]
  const flow = ["Press", "Speak", "Process Locally", "Get Results"]

  return (
    <section id="problem" className="px-6 py-16 md:px-12 md:py-24 bg-background">
      {/* High-Contrast Split Comparison Box (Flat Banner style, sharp edges, outer border, no shadow) */}
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 overflow-hidden border border-foreground/10">
        {/* Left Side: Status Quo */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-background text-foreground p-8 sm:p-12 md:p-16 flex flex-col justify-between min-h-[380px] border-b md:border-b-0 md:border-r border-foreground/10"
        >
          <div>
            <p className="text-[10px] uppercase font-bold tracking-[0.25em] text-foreground/45">
              STATUS QUO
            </p>
            <h3 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[0.92] tracking-tighter uppercase text-foreground mt-4 mb-8">
              Today&apos;s<br />
              Assistants.
            </h3>
          </div>
          
          <ul className="space-y-4 text-xs sm:text-sm font-medium tracking-wide text-foreground/60">
            {today.map((item) => (
              <li key={item} className="flex items-center gap-6">
                <span className="text-foreground/30 font-light">—</span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right Side: The NIXIE Way */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#111111] text-white p-8 sm:p-12 md:p-16 flex flex-col justify-between min-h-[380px]"
        >
          <div>
            <p className="text-[10px] uppercase font-bold tracking-[0.25em] text-white/45">
              THE NIXIE WAY
            </p>
            <h3 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[0.92] tracking-tighter uppercase text-white mt-4 mb-8">
              Nixie.
            </h3>
          </div>
          
          <ul className="space-y-4 text-xs sm:text-sm font-medium tracking-wide text-white/70">
            {nixie.map((item) => (
              <li key={item} className="flex items-center gap-6">
                <span className="text-white/30 font-light">—</span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Bottom Flow Steps */}
      <div className="mx-auto max-w-7xl mt-12 border-t border-foreground/10 pt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {flow.map((step, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              className="flex flex-col gap-1"
            >
              <span className="text-[9px] font-bold uppercase tracking-wider text-foreground/40">
                Step {i + 1}
              </span>
              <span className="text-base font-bold uppercase tracking-tight text-foreground/85">
                {step}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
