import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { ButtonComponent } from "../../components/ui/button.component"

@Component({
  selector: "app-social-section",
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <section class="py-24 border-t overflow-hidden bg-background">
      <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row justify-between items-end mb-20">
          <h2 class="text-6xl md:text-8xl font-bold tracking-tighter leading-none">In social media</h2>
          <app-button variant="outline" className="mt-8 md:mt-0">Go to Instagram</app-button>
        </div>
        
        <div class="flex items-center gap-8 overflow-hidden">
          <button class="w-12 h-12 rounded-full border flex items-center justify-center shrink-0 hover:bg-primary hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          
          <div class="flex gap-8 animate-scroll whitespace-nowrap">
            <div class="w-72 aspect-square rounded-[40px] overflow-hidden border shrink-0">
              <img src="/images/attachments-gen-images-public-social-design-screenshot-1.jpg" alt="Social 1" class="w-full h-full object-cover" />
            </div>
            <div class="w-72 aspect-square rounded-[40px] overflow-hidden border shrink-0">
              <img src="/images/attachments-gen-images-public-social-design-screenshot-2.jpg" alt="Social 2" class="w-full h-full object-cover" />
            </div>
            <div class="w-72 aspect-square rounded-[40px] overflow-hidden border shrink-0">
              <img src="/images/attachments-gen-images-public-social-design-screenshot-3.jpg" alt="Social 3" class="w-full h-full object-cover" />
            </div>
            <div class="w-72 aspect-square rounded-[40px] overflow-hidden border shrink-0">
              <img src="/images/attachments-gen-images-public-social-design-screenshot-4.jpg" alt="Social 4" class="w-full h-full object-cover" />
            </div>
          </div>
          
          <button class="w-12 h-12 rounded-full border flex items-center justify-center shrink-0 hover:bg-primary hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
    @keyframes scroll {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    .animate-scroll {
      animation: none; /* Add back if auto-scroll is needed */
    }
  `,
  ],
})
export class SocialSectionComponent {}
