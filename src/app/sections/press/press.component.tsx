import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { ButtonComponent } from "../../components/ui/button.component"
import { BadgeComponent } from "../../components/ui/badge.component"

@Component({
  selector: "app-press",
  standalone: true,
  imports: [CommonModule, ButtonComponent, BadgeComponent],
  template: `
    <section class="py-24 border-t">
      <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row justify-between items-end mb-20">
          <h2 class="text-6xl md:text-8xl font-bold tracking-tighter leading-none">In the press</h2>
          <app-button variant="primary" className="mt-8 md:mt-0">View more</app-button>
        </div>
        
        <div class="grid md:grid-cols-3 gap-10">
          <div class="group cursor-pointer">
            <div class="aspect-[16/10] rounded-[40px] overflow-hidden border mb-6 relative">
              <img src="/images/attachments-gen-images-public-ui-design-screenshots.jpg" alt="Press 1" class="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" />
              <app-badge variant="default" className="absolute top-6 left-6">Must to read</app-badge>
            </div>
            <h3 class="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">Newsletters template: blog posts, articles, features, sales</h3>
            <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">
              <span class="w-2 h-2 rounded-full bg-primary"></span> READ MORE
            </div>
          </div>
          
          <div class="group cursor-pointer">
            <div class="aspect-[16/10] rounded-[40px] overflow-hidden border mb-6 relative">
              <img src="/images/attachments-gen-images-public-gaming-ui-template.jpg" alt="Press 2" class="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" />
              <app-badge variant="default" className="absolute top-6 left-6">New</app-badge>
            </div>
            <h3 class="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">Nextgen - new template about games and industry</h3>
            <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">
              <span class="w-2 h-2 rounded-full bg-primary"></span> READ MORE
            </div>
          </div>
          
          <div class="group cursor-pointer">
            <div class="aspect-[16/10] rounded-[40px] overflow-hidden border mb-6 relative">
              <img src="/images/attachments-gen-images-public-business-software-dashboard.png" alt="Press 3" class="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" />
              <app-badge variant="default" className="absolute top-6 left-6">Must to read</app-badge>
            </div>
            <h3 class="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">Enigma Software solutions for startups is the best choice</h3>
            <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">
              <span class="w-2 h-2 rounded-full bg-primary"></span> READ MORE
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PressComponent {}
