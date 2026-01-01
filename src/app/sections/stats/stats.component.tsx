import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"

@Component({
  selector: "app-stats",
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-24 border-y overflow-hidden">
      <div class="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
        <div class="relative">
          <div class="absolute -top-10 -left-10 text-primary font-bold text-xs">SINCE 2019</div>
          <h2 class="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-4">In numbers</h2>
          <div class="relative aspect-video max-w-md">
             <img src="/3d-abstract-triangle-shape.jpg" alt="3D Triangle" class="absolute top-0 right-0 w-64 h-64 object-contain animate-float" />
             <img src="/3d-abstract-cone-shape.jpg" alt="3D Cone" class="absolute bottom-0 left-0 w-32 h-32 object-contain animate-float delay-1000" />
          </div>
        </div>
        <div class="space-y-12">
          <div class="flex items-start justify-between border-b pb-8">
            <div class="max-w-xs">
              <h3 class="text-xl font-bold mb-2">Happy clients</h3>
              <p class="text-sm text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet.</p>
            </div>
            <span class="text-6xl md:text-8xl font-bold tracking-tighter">1000+</span>
          </div>
          <div class="flex items-start justify-between border-b pb-8">
            <div class="max-w-xs">
              <h3 class="text-xl font-bold mb-2">Products created</h3>
              <p class="text-sm text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet.</p>
            </div>
            <span class="text-6xl md:text-8xl font-bold tracking-tighter">20+</span>
          </div>
          <div class="flex items-start justify-between">
            <div class="max-w-xs">
              <h3 class="text-xl font-bold mb-2">Investments received</h3>
              <p class="text-sm text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet.</p>
            </div>
            <span class="text-6xl md:text-8xl font-bold tracking-tighter">$5M+</span>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class StatsComponent {}
