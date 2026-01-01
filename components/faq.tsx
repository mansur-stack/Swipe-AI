import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Search, Zap, FileText, User } from "lucide-react"

export function FAQ() {
  const faqs = [
    {
      icon: Search,
      title: "Make the FAQs easy to find",
      content: "Our FAQ system is designed to be intuitive and accessible for all users.",
    },
    {
      icon: Zap,
      title: "Keep answers short",
      content: "We focus on providing concise, actionable information to save your time.",
    },
    {
      icon: FileText,
      title: "Write the FAQ sheet in an actual question-and-answer format",
      content: "Structured format helps users quickly scan and find what they need.",
    },
    {
      icon: User,
      title: "Write questions from the point of view of your customer",
      content: "Empathetic communication ensures clarity and builds trust.",
    },
  ]

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-16">Frequently asked questions</h2>
        <div className="max-w-2xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-none mb-4">
                <AccordionTrigger className="hover:no-underline py-4 px-0">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-full border border-border">
                      <faq.icon className="size-5" />
                    </div>
                    <span className="text-lg font-bold">{faq.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.content}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
