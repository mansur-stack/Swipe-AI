import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { ButtonComponent } from "../../components/ui/button.component"

@Component({
  selector: "app-features",
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <section class="py-24 relative overflow-hidden">
      <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row justify-between items-end mb-20">
          <h2 class="text-5xl md:text-7xl font-bold tracking-tighter max-w-xl">Get to know our main features</h2>
          <app-button variant="primary" className="mt-8 md:mt-0">Buy now</app-button>
        </div>
        
        <div class="grid md:grid-cols-3 gap-8">
          <div class="group p-8 rounded-3xl border bg-card hover:shadow-xl transition-all duration-300 relative overflow-hidden">
            <div class="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <h3 class="text-3xl font-bold mb-4">Simple</h3>
            <p class="text-muted-foreground mb-8">Here you will not find complex technological solutions that will baffle you.</p>
            <ul class="space-y-4">
              <li class="flex items-center gap-3 text-sm"><span class="w-2 h-2 rounded-full bg-primary"></span> Save your resources on development</li>
              <li class="flex items-center gap-3 text-sm"><span class="w-2 h-2 rounded-full bg-primary"></span> Easy to understand</li>
              <li class="flex items-center gap-3 text-sm"><span class="w-2 h-2 rounded-full bg-primary"></span> User friendly</li>
            </ul>
          </div>
          
          <div class="group p-8 rounded-3xl border bg-card hover:shadow-xl transition-all duration-300 relative overflow-hidden">
            <div class="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <h3 class="text-3xl font-bold mb-4">Customizable</h3>
            <p class="text-muted-foreground mb-8">You can reuse blocks and individual elements to create something unique on your website.</p>
            <ul class="space-y-4">
              <li class="flex items-center gap-3 text-sm"><span class="w-2 h-2 rounded-full bg-yellow-400"></span> Reuse the sections and create your own style</li>
              <li class="flex items-center gap-3 text-sm"><span class="w-2 h-2 rounded-full bg-yellow-400"></span> Save your time</li>
              <li class="flex items-center gap-3 text-sm"><span class="w-2 h-2 rounded-full bg-yellow-400"></span> Unique design</li>
            </ul>
            <img src="/3d-abstract-sphere-glass.jpg" alt="Glass Shape" class="absolute -bottom-10 -right-10 w-40 h-40 opacity-50 group-hover:scale-110 transition-transform" />
          </div>
          
          <div class="group p-8 rounded-3xl border bg-card hover:shadow-xl transition-all duration-300 relative overflow-hidden">
            <div class="absolute top-0 right-0 w-32 h-32 bg-green-400/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <h3 class="text-3xl font-bold mb-4">Stylish</h3>
            <p class="text-muted-foreground mb-8">Right and without unnecessary tinsel, just scroll through this template and you will see.</p>
            <ul class="space-y-4">
              <li class="flex items-center gap-3 text-sm"><span class="w-2 h-2 rounded-full bg-green-400"></span> Unique design</li>
              <li class="flex items-center gap-3 text-sm"><span class="w-2 h-2 rounded-full bg-green-400"></span> Unforgettable 3D elements and trendy glass-effect</li>
              <li class="flex items-center gap-3 text-sm"><span class="w-2 h-2 rounded-full bg-green-400"></span> Design that drives an industry</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class FeaturesComponent {}
