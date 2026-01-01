import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "$29",
      features: [
        "Free 30-days trial period",
        "Professional design and guidelines for customization",
        "Unlimited amount of pages to change",
        "24/7 technical support",
        "Advanced security components",
      ],
    },
    {
      name: "Pro",
      price: "$39",
      popular: true,
      features: [
        "Free 30-days trial period",
        "Professional design and guidelines for customization",
        "Unlimited amount of pages to change",
        "24/7 technical support",
        "Advanced security components",
      ],
    },
  ]

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-16">Price plans</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative p-8 rounded-2xl border ${plan.popular ? "border-primary shadow-lg" : "border-border"}`}
            >
              {plan.popular && (
                <span className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  Best value
                </span>
              )}
              <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">/ month</span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm">
                    <Check className="size-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                Buy now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
