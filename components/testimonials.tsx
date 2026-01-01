import Image from "next/image"

export function Testimonials() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-16">People talk about us</h2>
        <div className="max-w-4xl bg-white p-12 rounded-3xl flex flex-col md:flex-row gap-12 items-center">
          <div className="relative size-32 shrink-0 overflow-hidden rounded-2xl">
            <Image src="/professional-male-portrait.png" alt="Joe Smith" fill className="object-cover" />
          </div>
          <div>
            <h4 className="text-xl font-bold">Joe Smith</h4>
            <p className="text-sm text-muted-foreground mb-6">CEO at Flatty</p>
            <p className="text-xl leading-relaxed italic">
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet. Nulla viverra
              quam sit amet lacus accumsan, ac interdum nibh eleifend."
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
