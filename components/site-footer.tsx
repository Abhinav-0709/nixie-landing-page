export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 py-6 md:px-10 bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center text-xs text-muted-foreground">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-semibold text-foreground tracking-tight">NIXIE</span>
          <span className="text-border">|</span>
          <span>The offline AI desk assistant.</span>
          <span className="hidden sm:inline text-border">•</span>
          <span className="text-[10px] uppercase tracking-wider font-semibold opacity-75">Built on ESP32-S3</span>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a href="#what" className="transition-colors hover:text-foreground">Overview</a>
          <a href="#action" className="transition-colors hover:text-foreground">Experience</a>
          <a href="#privacy" className="transition-colors hover:text-foreground">Privacy</a>
          <a href="#waitlist" className="transition-colors hover:text-foreground">Waitlist</a>
        </div>
      </div>
    </footer>
  )
}
