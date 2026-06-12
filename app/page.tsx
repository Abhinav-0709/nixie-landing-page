import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/hero"
import { WhatIsNixie } from "@/components/what-is-nixie"
import { ProblemSolution } from "@/components/problem-solution"
import { SeeItInAction } from "@/components/see-it-in-action"
import { BuiltForProductivity } from "@/components/built-for-productivity"
import { PrivacyFirst } from "@/components/privacy-first"
import { FinalCta } from "@/components/final-cta"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <Hero />
      <WhatIsNixie />
      <ProblemSolution />
      <SeeItInAction />
      <BuiltForProductivity />
      <PrivacyFirst />
      <FinalCta />
      <SiteFooter />
    </main>
  )
}
