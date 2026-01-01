import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"

@Component({
  selector: "app-faq",
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-24 relative overflow-hidden">
      <div class="container mx-auto px-4 grid lg:grid-cols-2 gap-20">
        <div>
          <h2 class="text-6xl md:text-8xl font-bold tracking-tighter mb-12">Frequently asked questions</h2>
          <div class="space-y-8">
            <div class="flex items-start gap-6 group cursor-pointer border-b pb-8">
              <div class="w-12 h-12 rounded-full border flex items-center justify-center group-hover:border-primary group-hover:text-primary transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
              </div>
              <h3 class="text-3xl font-bold">Make the FAQs easy to find</h3>
            </div>
            <div class="flex items-start gap-6 group cursor-pointer border-b pb-8">
              <div class="w-12 h-12 rounded-full border flex items-center justify-center group-hover:border-primary group-hover:text-primary transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
              </div>
              <h3 class="text-3xl font-bold">Keep answers short</h3>
            </div>
            <div class="flex items-start gap-6 group cursor-pointer border-b pb-8">
              <div class="w-12 h-12 rounded-full border flex items-center justify-center group-hover:border-primary group-hover:text-primary transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
              </div>
              <h3 class="text-3xl font-bold">Write the FAQ sheet in an actual question-and-answer format</h3>
            </div>
            <div class="flex items-start gap-6 group cursor-pointer border-b pb-8">
              <div class="w-12 h-12 rounded-full border flex items-center justify-center group-hover:border-primary group-hover:text-primary transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
              </div>
              <h3 class="text-3xl font-bold">Write questions from the point of view of your customer</h3>
            </div>
          </div>
        </div>
        <div class="relative flex items-center justify-center">
          <img src="/images/attachments-gen-images-public-abstract-3d-yellow-sphere.jpg" alt="Abstract Shapes" class="w-full max-w-md object-contain animate-float" />
        </div>
      </div>
    </section>
  `,
})
export class FaqComponent {}
