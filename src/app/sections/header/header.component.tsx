import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { ButtonComponent } from "../../components/ui/button.component"

@Component({
  selector: "app-header",
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <header class="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div class="container mx-auto px-4 py-4 flex items-center justify-between">
        <div class="flex items-center gap-8">
          <a href="/" class="text-2xl font-bold tracking-tight text-primary italic">swipe</a>
          <nav class="hidden md:flex items-center gap-6">
            <a href="#" class="text-sm font-medium hover:text-primary transition-colors">About</a>
            <a href="#" class="text-sm font-medium hover:text-primary transition-colors">Features</a>
            <a href="#" class="text-sm font-medium hover:text-primary transition-colors">Pricing</a>
            <a href="#" class="text-sm font-medium hover:text-primary transition-colors">Team</a>
            <a href="#" class="text-sm font-medium hover:text-primary transition-colors">FAQ</a>
            <a href="#" class="text-sm font-medium hover:text-primary transition-colors">Feedback</a>
            <a href="#" class="text-sm font-medium hover:text-primary transition-colors">Blog</a>
            <a href="#" class="text-sm font-medium hover:text-primary transition-colors">Contact</a>
          </nav>
        </div>
        <app-button variant="outline" className="hidden md:flex">Buy now</app-button>
        <button class="md:hidden text-foreground">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>
      </div>
    </header>
  `,
})
export class HeaderComponent {}
