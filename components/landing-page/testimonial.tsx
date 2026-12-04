import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/container/section-heading"

const testimonials = [
  { name: "Sophie Martin", org: "Startup Innov", text: "Grâce à son expertise full-stack, il a su transformer notre idée en une application fonctionnelle en un temps record." },
  { name: "Jean Dupont", org: "Agence Web", text: "Toujours pro, toujours efficace. Son code est propre et maintenable." },
  { name: "Lucie Bernard", org: "Freelance Client", text: "Excellente communication et livraison rapide. Je recommande vivement !" },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="container mx-auto py-16">
      <SectionHeading
        eyebrow="08 // Client feedback"
        title="Avis & Retours"
      />
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <Card key={t.name}>
            <CardContent className="pt-6">
              <p className="mb-4">"{t.text}"</p>
              <p className="font-semibold">{t.name}</p>
              <p className="text-muted-foreground text-sm">{t.org}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
