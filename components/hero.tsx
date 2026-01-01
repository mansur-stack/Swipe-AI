import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tighter text-balance">
              Accessible way to start your business
            </h1>
            <p className="text-xl text-muted-foreground max-w-[600px] text-pretty">
              Simple. Customizable. Stylish. Create a high-end, modern business landing page that converts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="px-8">
                Get demo for free
              </Button>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="relative w-full aspect-square max-w-[500px] mx-auto">
              <Image
                src="/images/frame-20-2812-29.jpeg"
                alt="3D Abstract Shape"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
