import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { ButtonComponent } from "../../components/ui/button.component"

@Component({
  selector: "app-team",
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <section class="py-24 border-t">
      <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <h2 class="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-4">Meet the team</h2>
            <p class="text-4xl md:text-6xl font-bold tracking-tighter text-muted-foreground">Want to join?</p>
          </div>
          <div class="flex gap-4 mt-8 md:mt-0">
             <app-button variant="primary">Join us</app-button>
             <app-button variant="outline">See all openings</app-button>
          </div>
        </div>
        
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div class="space-y-4">
            <div class="aspect-[4/5] rounded-[40px] overflow-hidden bg-muted relative group">
              <img src="/images/attachments-gen-images-public-professional-male-portrait.png" alt="Martin Fury" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>
            <div class="text-center">
              <h3 class="text-xl font-bold">Martin Fury</h3>
              <p class="text-sm text-muted-foreground">CEO & Co-Founder</p>
            </div>
          </div>
          <div class="space-y-4">
            <div class="aspect-[4/5] rounded-[40px] overflow-hidden bg-muted relative group">
              <img src="/images/attachments-gen-images-public-male-tech-lead-portrait.jpg" alt="Timothy Crash" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>
            <div class="text-center">
              <h3 class="text-xl font-bold">Timothy Crash</h3>
              <p class="text-sm text-muted-foreground">CTO & Co-Founder</p>
            </div>
          </div>
          <div class="space-y-4">
            <div class="aspect-[4/5] rounded-[40px] overflow-hidden bg-muted relative group">
              <img src="/images/attachments-gen-images-public-professional-female-portrait.png" alt="Miranda Loudy" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>
            <div class="text-center">
              <h3 class="text-xl font-bold">Miranda Loudy</h3>
              <p class="text-sm text-muted-foreground">Global HRD</p>
            </div>
          </div>
          <div class="space-y-4">
            <div class="aspect-[4/5] rounded-[40px] overflow-hidden bg-muted relative group">
              <img src="/images/attachments-gen-images-public-male-product-manager-portrait.jpg" alt="Jim Partners" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>
            <div class="text-center">
              <h3 class="text-xl font-bold">Jim Partners</h3>
              <p class="text-sm text-muted-foreground">Chief Product Officer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class TeamComponent {}
