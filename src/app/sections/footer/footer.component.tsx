import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"

@Component({
  selector: "app-footer",
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="py-24 border-t relative overflow-hidden">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-4 gap-12 mb-20">
          <div class="col-span-2 space-y-8">
            <a href="/" class="text-4xl font-bold italic tracking-tighter text-primary">swipe</a>
            <div class="space-y-2">
              <p class="text-sm text-muted-foreground font-medium">Kyiv, Ukraine</p>
              <p class="text-xl font-bold">hello.craftengine&#64;gmail.com</p>
            </div>
            <p class="text-sm text-muted-foreground">Made with 💜 by Craftengine 🇺🇿</p>
          </div>
          
          <div class="grid grid-cols-2 gap-8 col-span-2">
            <div class="space-y-4">
              <h4 class="font-bold">Links</h4>
              <ul class="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" class="hover:text-primary transition-colors">About</a></li>
                <li><a href="#" class="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#" class="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" class="hover:text-primary transition-colors">Team</a></li>
              </ul>
            </div>
            <div class="space-y-4">
              <h4 class="font-bold">Support</h4>
              <ul class="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" class="hover:text-primary transition-colors">FAQ</a></li>
                <li><a href="#" class="hover:text-primary transition-colors">Feedback</a></li>
                <li><a href="#" class="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" class="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div class="pt-12 border-t flex flex-col md:flex-row justify-between items-center gap-6">
          <p class="text-sm text-muted-foreground">© Swipe. All rights reserved. Powered by Webflow</p>
          <div class="flex items-center gap-6 text-sm font-medium">
            <a href="#" class="hover:text-primary transition-colors">Twitter</a>
            <a href="#" class="hover:text-primary transition-colors">Facebook</a>
            <a href="#" class="hover:text-primary transition-colors">Instagram</a>
            <a href="#" class="hover:text-primary transition-colors">Licensing</a>
          </div>
        </div>
      </div>
      
      <!-- Decor shape in footer -->
      <div class="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/4 opacity-10 pointer-events-none">
         <img src="/images/frame-20-2812-29.jpeg" alt="Abstract Footer Shape" class="w-[600px] h-[600px] object-contain rotate-12" />
      </div>
    </footer>
  `,
})
export class FooterComponent {}
