import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { ButtonComponent } from "../../components/ui/button.component"

@Component({
  selector: "app-contact",
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <section class="py-24 border-t overflow-hidden">
      <div class="container mx-auto px-4">
        <h2 class="text-6xl md:text-8xl font-bold tracking-tighter mb-20">Contact us</h2>
        
        <div class="grid lg:grid-cols-2 gap-16 items-start">
          <div class="relative">
            <img src="/images/attachments-gen-images-public-3d-triangle-neon-green.jpg" alt="3D Shape" class="w-64 h-64 mb-12 animate-float" />
            <div class="space-y-4 max-w-md text-sm text-muted-foreground">
              <p>* The most popular questions are listed in the FAQs: blog posts, articles, features, sales and objections.</p>
              <p>Support service will contact you within 48 hours.</p>
            </div>
          </div>
          
          <form class="space-y-8 bg-muted/30 p-10 rounded-[40px] border relative">
             <div class="absolute -top-10 -right-10 w-40 h-40 opacity-20 pointer-events-none">
                <img src="/3d-abstract-blue-torus.jpg" alt="Torus" class="w-full h-full animate-spin-slow" />
             </div>
            <div class="space-y-2">
              <label class="text-xs font-bold uppercase tracking-wider">How can we call you?</label>
              <input type="text" placeholder="Enter your name" class="w-full bg-background border rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
            </div>
            <div class="space-y-2">
              <label class="text-xs font-bold uppercase tracking-wider">How can we contact you?</label>
              <input type="email" placeholder="Enter your email" class="w-full bg-background border rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
            </div>
            <div class="space-y-2">
              <label class="text-xs font-bold uppercase tracking-wider">How can we help you?</label>
              <textarea placeholder="Enter your message" rows="4" class="w-full bg-background border rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"></textarea>
            </div>
            <app-button variant="primary" className="w-full py-5 text-base shadow-xl shadow-primary/20">Submit</app-button>
          </form>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {}
