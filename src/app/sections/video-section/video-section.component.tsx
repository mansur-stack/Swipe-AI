import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"

@Component({
  selector: "app-video-section",
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-24 bg-foreground text-background overflow-hidden">
      <div class="container mx-auto px-4">
        <h2 class="text-5xl md:text-7xl font-bold tracking-tighter mb-16 max-w-xl">Watch video to discover advantages</h2>
        
        <div class="relative group rounded-[40px] overflow-hidden border-8 border-background/10 aspect-video">
          <img src="/images/attachments-gen-images-public-office-team-collaboration.png" alt="Video Preview" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
          <div class="absolute inset-0 flex items-center justify-center bg-black/40">
            <button class="w-24 h-24 rounded-full bg-white text-primary flex items-center justify-center shadow-2xl scale-100 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="m7 4 12 8-12 8V4z"/></svg>
            </button>
            <div class="absolute bottom-8 left-8 flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
              <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span class="text-sm font-medium">Product Overview</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class VideoSectionComponent {}
