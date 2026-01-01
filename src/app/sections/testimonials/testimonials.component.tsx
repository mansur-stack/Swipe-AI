import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"

@Component({
  selector: "app-testimonials",
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-24 border-t overflow-hidden relative">
      <div class="container mx-auto px-4">
        <h2 class="text-6xl md:text-8xl font-bold tracking-tighter mb-20 max-w-lg">People talk about us</h2>
        
        <div class="bg-muted/30 p-12 md:p-20 rounded-[60px] border relative overflow-hidden group">
          <!-- 3D Decor in testimonial -->
          <div class="absolute -top-10 -right-10 w-40 h-40 opacity-20 pointer-events-none group-hover:scale-110 transition-transform duration-700">
             <img src="/placeholder.svg?height=200&width=200" alt="Triangle" class="w-full h-full" />
          </div>
          
          <div class="grid md:grid-cols-[200px_1fr] gap-12 items-center">
            <div class="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img src="/images/attachments-gen-images-public-smiling-male-face-portrait.jpg" alt="Joe Smith" class="w-full h-full object-cover" />
            </div>
            <div class="space-y-8">
              <div class="flex items-center justify-between">
                <div>
                  <h3 class="text-3xl font-bold">Joe Smith</h3>
                  <p class="text-muted-foreground">CEO at Flatty</p>
                </div>
                <div class="flex gap-1 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                </div>
              </div>
              <p class="text-3xl font-medium leading-relaxed italic">
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet. Nulla viverra quam sit amet lacus accumsan, ac interdum nibh eleifend."
              </p>
              <div class="flex gap-4 items-center pt-8 border-t">
                 <button class="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-primary hover:text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button>
                 <button class="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-primary hover:text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class TestimonialsComponent {}
