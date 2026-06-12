"use client"

import { motion } from "framer-motion"

const pipeline = ["User", "NIXIE", "Local PC", "Whisper AI", "Response"]
const points = ["No cloud processing", "No subscriptions", "No vendor lock-in"]

export function PrivacyFirst() {
  return (
    <section id="privacy" className="bg-foreground px-6 py-24 text-background md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 md:grid-cols-2 md:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-6 text-xs uppercase tracking-[0.25em] text-background/50">
              Privacy First
            </p>
            <h2 className="text-balance text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
              Your Voice
              <br />
              Stays With You
            </h2>
            <ul className="mt-10 space-y-4">
              {points.map((p, i) => (
                <motion.li
                  key={p}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-center gap-3 text-lg text-background/80"
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-background" />
                  {p}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <div className="flex flex-col justify-center">
            <motion.ol
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-px overflow-hidden rounded-xl border border-background/15"
            >
              {pipeline.map((node, i) => (
                <motion.li
                  key={node}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 100, damping: 15, delay: i * 0.08 }}
                  className="flex items-center justify-between border-b border-background/10 px-6 py-5 last:border-b-0"
                >
                  <span className="flex items-center gap-4">
                    <span className="font-mono text-xs text-background/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xl font-medium">{node}</span>
                  </span>
                  {i < pipeline.length - 1 && (
                    <span className="text-background/30" aria-hidden="true">
                      ↓
                    </span>
                  )}
                </motion.li>
              ))}
            </motion.ol>
          </div>
        </div>
      </div>
    </section>
  )
}
