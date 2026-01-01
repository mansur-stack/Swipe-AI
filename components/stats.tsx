export function Stats() {
  const stats = [
    { label: "Happy clients", value: "1000+", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { label: "Products created", value: "20+", desc: "Ut fringilla interdum aliquet. Ut fringilla interdum aliquet." },
    {
      label: "Investments received",
      value: "$5M+",
      desc: "Ut fringilla interdum aliquet. Ut fringilla interdum aliquet.",
    },
  ]

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col gap-4">
              <span className="text-muted-foreground font-medium uppercase tracking-widest text-xs">SINCE 2019</span>
              <h3 className="text-2xl font-bold">{stat.label}</h3>
              <p className="text-muted-foreground text-sm">{stat.desc}</p>
              <span className="text-6xl font-bold mt-4">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
