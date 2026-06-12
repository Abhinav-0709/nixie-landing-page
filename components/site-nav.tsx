export function SiteNav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="text-lg font-semibold tracking-tight">
          NIXIE
        </a>
        <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#what" className="transition-colors hover:text-foreground">
            Overview
          </a>
          <a href="#action" className="transition-colors hover:text-foreground">
            Experience
          </a>
          <a href="#privacy" className="transition-colors hover:text-foreground">
            Privacy
          </a>
        </div>
        <a
          href="#waitlist"
          className="rounded-full border border-foreground px-4 py-2 text-xs font-medium tracking-wide transition-colors hover:bg-foreground hover:text-background"
        >
          Join Waitlist
        </a>
      </nav>
    </header>
  )
}
