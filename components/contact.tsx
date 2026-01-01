import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export function Contact() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-20">
          <div className="flex-1">
            <h2 className="text-6xl font-bold mb-12">Contact us</h2>
            <p className="text-sm text-muted-foreground mt-20 max-w-sm">
              * The most popular questions are listed in the FAQs. Hello, we are ready to help you with any of your
              questions, wishes and objections. Support service will contact you within 48 hours.
            </p>
          </div>
          <div className="flex-1 bg-muted/10 p-12 rounded-3xl space-y-8">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-muted-foreground">How can we call you?</label>
              <Input
                placeholder="Enter your name"
                className="bg-transparent border-0 border-b rounded-none px-0 focus-visible:ring-0"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-muted-foreground">How can we contact you?</label>
              <Input
                placeholder="Enter your email"
                className="bg-transparent border-0 border-b rounded-none px-0 focus-visible:ring-0"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-muted-foreground">How can we help you?</label>
              <Textarea
                placeholder="Enter your message"
                className="bg-transparent border-0 border-b rounded-none px-0 focus-visible:ring-0 min-h-[100px] resize-none"
              />
            </div>
            <Button className="w-full py-6 text-lg">Submit</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
