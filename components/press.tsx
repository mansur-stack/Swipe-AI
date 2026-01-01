import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export function Press() {
  const articles = [
    {
      title: "Newsletters template: blog posts, articles, features, sales",
      badge: "Must to read",
      img: "/images/frame-20-2812-29.jpeg",
    },
    { title: "Nextgen - new template about games and industry", badge: "New", img: "/images/frame-20-2812-29.jpeg" },
    {
      title: "Enigma Software for startups is the best choice",
      badge: "Must to read",
      img: "/images/frame-20-2812-29.jpeg",
    },
  ]

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-16">
          <h2 className="text-4xl font-bold">In the press</h2>
          <button className="px-6 py-2 bg-primary/10 text-primary rounded-md text-sm font-medium hover:bg-primary/20 transition-colors">
            View more
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <div key={i} className="group">
              <div className="relative aspect-video mb-6 overflow-hidden rounded-2xl bg-muted">
                <Image src={article.img || "/placeholder.svg"} alt={article.title} fill className="object-cover" />
              </div>
              <Badge variant="outline" className="mb-4">
                {article.badge}
              </Badge>
              <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">{article.title}</h3>
              <a href="#" className="text-sm font-bold border-b border-foreground pb-1 uppercase tracking-tighter">
                Read more
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
