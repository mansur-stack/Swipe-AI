import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Features() {
  const features = [
    { title: "Simple", desc: "Here you will not find complex technological solutions that will baffle you." },
    {
      title: "Customizable",
      desc: "You can reuse blocks and individual elements to create something unique on your website.",
    },
    {
      title: "Stylish",
      desc: "Right and without unnecessary tinsel, just scroll through this template and you will see.",
    },
  ]

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-16">Get to know our main features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <Card key={i} className="border-none shadow-none bg-muted/20">
              <CardHeader>
                <CardTitle className="text-2xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
