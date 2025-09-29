import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">🐕</span>
            </div>
            <span className="font-bold text-xl text-foreground">PawPals Daycare</span>
          </div>

          <Button asChild className="hidden md:inline-flex">
            <a href="#waitlist">Get Early Access</a>
          </Button>
        </div>
      </div>
    </header>
  )
}
