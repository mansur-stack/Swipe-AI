import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight">swipe</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">
            About
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Pricing
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Team
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Blog
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Contact
          </a>
        </nav>
        <Button>Buy now</Button>
      </div>
    </header>
  )
}
