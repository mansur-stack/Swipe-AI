import Image from "next/image"

export function Team() {
  const members = [
    { name: "Martin Fury", role: "CEO & Co-Founder", img: "/professional-male-portrait.png" },
    { name: "Timothy Crash", role: "CTO & Co-Founder", img: "/male-tech-lead-portrait.jpg" },
    { name: "Miranda Loudy", role: "Global HRD", img: "/professional-female-portrait.png" },
    { name: "Jim Partners", role: "Chief Product Officer", img: "/male-product-manager-portrait.jpg" },
  ]

  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-bold">Meet the team</h2>
            <p className="text-4xl font-bold text-muted-foreground">Want to join?</p>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-2 bg-primary text-white rounded-md text-sm font-medium">Join us</button>
            <button className="px-6 py-2 border rounded-md text-sm font-medium">See all openings</button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {members.map((member, i) => (
            <div key={i} className="text-center group">
              <div className="relative aspect-square mb-4 overflow-hidden rounded-xl grayscale group-hover:grayscale-0 transition-all">
                <Image src={member.img || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
              </div>
              <h4 className="font-bold">{member.name}</h4>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
