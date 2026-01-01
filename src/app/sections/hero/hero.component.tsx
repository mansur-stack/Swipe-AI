import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { ButtonComponent } from "../../components/ui/button.component"

@Component({
  selector: "app-hero",
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <section class="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
      <div class="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div class="max-w-2xl">
          <h1 class="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight text-balance">
            Accessible way to start your business
          </h1>
          <p class="text-xl text-muted-foreground mb-10 max-w-lg">
            Simple. Customizable. Stylish. The most modern way to scale your business with ease.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 mb-12">
            <app-button variant="primary" className="shadow-lg shadow-primary/25">Get demo for free</app-button>
            <button class="flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors group px-4 py-2">
              <span class="w-10 h-10 rounded-full border flex items-center justify-center group-hover:border-primary transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="text-primary"><path d="m7 4 12 8-12 8V4z"/></svg>
              </span>
              WATCH FULL VIDEO
            </button>
          </div>
        </div>
        <div class="relative flex justify-center lg:justify-end">
          <div class="relative w-full max-w-[600px] aspect-square">
            <img 
              src="/images/frame-20-2812-29.jpeg" 
              alt="3D Abstract Shape" 
              class="w-full h-full object-contain animate-float"
            />
          </div>
          <div class="absolute bottom-10 right-0 flex flex-col gap-4 text-muted-foreground">
            <a href="#" class="hover:text-primary transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg></a>
            <a href="#" class="hover:text-primary transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a>
            <a href="#" class="hover:text-primary transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
          </div>
        </div>
      </div>
      
      <!-- Partner Logos -->
      <div class="container mx-auto px-4 mt-20">
        <div class="flex flex-wrap justify-between items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          <span class="text-3xl font-black tracking-tighter italic">swipe</span>
          <span class="text-3xl font-black tracking-tighter italic">webflow</span>
          <span class="text-3xl font-black tracking-tighter italic">swipe</span>
          <span class="text-3xl font-black tracking-tighter italic">webflow</span>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {}
