import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { ButtonComponent } from "../../components/ui/button.component"

@Component({
  selector: "app-pricing",
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <section class="py-32 relative overflow-hidden">
      <div class="container mx-auto px-4">
        <h2 class="text-7xl md:text-9xl font-bold tracking-tighter mb-24 opacity-10 absolute top-0 left-4 pointer-events-none">Pricing</h2>
        <h3 class="text-5xl md:text-7xl font-bold tracking-tighter mb-20 relative z-10">Price plans</h3>
        
        <div class="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <!-- Basic Plan -->
          <div class="p-12 rounded-[40px] border bg-card flex flex-col justify-between relative group hover:shadow-2xl transition-shadow">
            <div class="absolute top-10 right-10 opacity-10 group-hover:opacity-100 transition-opacity">
               <img src="/3d-abstract-ring-shape.jpg" alt="Ring" class="w-24 h-24 animate-spin-slow" />
            </div>
            <div>
              <h4 class="text-4xl font-bold mb-10">Basic</h4>
              <ul class="space-y-6 mb-12">
                <li class="flex items-center gap-3 text-sm text-muted-foreground"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-primary"><polyline points="20 6 9 17 4 12"/></svg> Free 30-days trial period</li>
                <li class="flex items-center gap-3 text-sm text-muted-foreground"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-primary"><polyline points="20 6 9 17 4 12"/></svg> Professional design and guidelines</li>
                <li class="flex items-center gap-3 text-sm text-muted-foreground"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-primary"><polyline points="20 6 9 17 4 12"/></svg> Unlimited amount of pages</li>
                <li class="flex items-center gap-3 text-sm opacity-30"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> 24/7 technical support</li>
                <li class="flex items-center gap-3 text-sm opacity-30"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Advanced security components</li>
              </ul>
            </div>
            <div class="flex items-end justify-between">
              <div>
                <span class="text-6xl font-bold">$29</span>
                <span class="text-muted-foreground text-sm ml-2">/ month</span>
              </div>
              <app-button variant="primary" className="px-10">Buy now</app-button>
            </div>
          </div>
          
          <!-- Pro Plan -->
          <div class="p-12 rounded-[40px] border-2 border-primary bg-card flex flex-col justify-between relative group shadow-2xl">
            <div class="absolute -top-4 right-10 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">Best value</div>
             <div class="absolute bottom-1/2 right-0 opacity-10 group-hover:opacity-100 transition-opacity translate-x-1/2">
               <img src="/3d-abstract-transparent-sphere.jpg" alt="Sphere" class="w-48 h-48 animate-float" />
            </div>
            <div>
              <h4 class="text-4xl font-bold mb-10">Pro</h4>
              <ul class="space-y-6 mb-12">
                <li class="flex items-center gap-3 text-sm text-muted-foreground"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-primary"><polyline points="20 6 9 17 4 12"/></svg> Free 30-days trial period</li>
                <li class="flex items-center gap-3 text-sm text-muted-foreground"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-primary"><polyline points="20 6 9 17 4 12"/></svg> Professional design and guidelines</li>
                <li class="flex items-center gap-3 text-sm text-muted-foreground"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-primary"><polyline points="20 6 9 17 4 12"/></svg> Unlimited amount of pages</li>
                <li class="flex items-center gap-3 text-sm text-muted-foreground"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-primary"><polyline points="20 6 9 17 4 12"/></svg> 24/7 technical support</li>
                <li class="flex items-center gap-3 text-sm text-muted-foreground"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-primary"><polyline points="20 6 9 17 4 12"/></svg> Advanced security components</li>
              </ul>
            </div>
            <div class="flex items-end justify-between relative z-10">
              <div>
                <span class="text-6xl font-bold">$39</span>
                <span class="text-muted-foreground text-sm ml-2">/ month</span>
              </div>
              <app-button variant="primary" className="px-10">Buy now</app-button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PricingComponent {}
