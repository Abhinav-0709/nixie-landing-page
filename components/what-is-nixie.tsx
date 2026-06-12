"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function WhatIsNixie() {
  return (
    <section id="what" className="px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative order-2 aspect-square w-full overflow-hidden rounded-xl bg-secondary md:order-1"
        >
          <Image
            src="/nixie-desk.png"
            alt="NIXIE sitting on a desk beside a laptop"
            fill
            className="object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 md:order-2"
        >
          <p className="mb-6 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            What is NIXIE
          </p>
          <h2 className="text-balance text-4xl font-semibold leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
            A Physical
            <br />
            Assistant For
            <br />
            Your Desk
          </h2>
          <p className="mt-8 text-pretty text-lg leading-relaxed text-muted-foreground">
            NIXIE is a small, dedicated object that lives on your desk. Press to
            talk, speak naturally, and let it handle the small frictions of your
            day — timers, reminders, focus sessions, calculations, and more.
          </p>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            All speech is understood locally through Whisper AI running on your
            own machine. There is no always-listening microphone, no cloud, and
            no subscription. Just a calm, tactile assistant that respects your
            attention and your privacy.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
