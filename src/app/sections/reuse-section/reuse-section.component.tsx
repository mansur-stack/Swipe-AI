import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"

@Component({
  selector: "app-reuse-section",
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-24 border-y overflow-hidden">
      <div class="container mx-auto px-4 grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 class="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-10">No need to know any technologies</h2>
          <div class="flex gap-4 mb-10">
            <div class="w-16 h-16 rounded-full bg-yellow-400 animate-bounce"></div>
            <div class="w-16 h-16 rounded-full bg-yellow-400 animate-bounce delay-150"></div>
            <div class="w-16 h-16 rounded-full bg-yellow-400 animate-bounce delay-300"></div>
          </div>
          <div class="space-y-6 max-w-lg">
            <h3 class="text-2xl font-bold">Easy to understand</h3>
            <p class="text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet. Nulla viverra quam sit amet lacus accumsan, ac interdum nibh eleifend. Vestibulum sed massa bibendum, porta ex sed, commodo tellus.</p>
            <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground cursor-pointer hover:text-foreground transition-colors">
              <span class="w-2 h-2 rounded-full bg-primary"></span> LEARN MORE
            </div>
          </div>
        </div>
        
        <div class="bg-muted/20 p-12 md:p-20 rounded-[60px] border flex flex-col justify-between aspect-square group">
           <div class="flex justify-between items-start mb-12">
             <h2 class="text-6xl md:text-8xl font-bold tracking-tighter leading-none">Reuse the sections</h2>
             <img src="/images/attachments-gen-images-public-3d-pink-abstract-pyramid.jpg" alt="Pyramid" class="w-48 h-48 animate-float group-hover:scale-110 transition-transform" />
           </div>
           <div class="flex justify-end">
             <img src="/images/attachments-gen-images-public-3d-green-cube.jpg" alt="Cube" class="w-24 h-24 animate-float delay-500" />
           </div>
        </div>
      </div>
    </section>
  `,
})
export class ReuseSectionComponent {}
