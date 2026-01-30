import { Card } from "@/components/ui/card"
import { Shield, Clock, MessageCircle, Smartphone } from "lucide-react"

const advantages = [
  {
    icon: Shield,
    title: "Mais credibilidade",
    description: "Seu negócio passa confiança desde o primeiro contato.",
  },
  {
    icon: Clock,
    title: "Presença online 24h",
    description: "Clientes encontram você a qualquer hora.",
  },
  {
    icon: MessageCircle,
    title: "Captação de clientes",
    description: "WhatsApp integrado para contato imediato.",
  },
  {
    icon: Smartphone,
    title: "Design responsivo",
    description: "Funciona perfeitamente no celular e no computador.",
  },
]

export function AdvantagesSection() {
  return (
    <section id="vantagens" className="section-dark section-transition py-24 px-4">
      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-on-dark">Por que ter um site profissional?</h2>
          <p className="text-xl text-on-dark/70 max-w-2xl mx-auto">
            Benefícios que fazem a diferença para o seu negócio
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon
            return (
              <Card
                key={index}
                className="p-8 text-center space-y-4 bg-[#222222] border-[#333333] hover:border-[#3B82F6] transition-all duration-300 hover:shadow-xl hover:shadow-[#3B82F6]/10 hover:bg-blue-translucent"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-blue-translucent">
                  <Icon className="w-7 h-7 text-[#3B82F6]" />
                </div>
                <h3 className="text-lg font-semibold text-on-dark">{advantage.title}</h3>
                <p className="text-sm text-on-dark/70 leading-relaxed">{advantage.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
