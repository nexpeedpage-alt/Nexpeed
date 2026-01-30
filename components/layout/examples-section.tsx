import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const WHATSAPP_URL = "https://wa.me/5562982748001?text=Olá%2C%20gostaria%20de%20desenvolver%20meu%20site!"

const examples = [
  {
    title: "Landing Page profissional para Dentista",
    description: "Solução digital focada em performance, unindo design estratégico, apresentação clara dos serviços e chamadas para ação que aumentam o número de agendamentos.",
    image: "/dentista.png",
  },
  {
    title: "Landing Page profissional para Escritório de Advocacia",
    description: "Página criada para apresentar serviços jurídicos, gerar confiança e facilitar o contato imediato, respeitando a comunicação profissional da área.",
    image: "/advgacia.png",

  },
]
export function ExamplesSection() {
  return (
    <section id="exemplos" className="section-light section-transition py-24 px-4">
      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-on-light">Portfólio</h2>
          <p className="text-xl text-on-light/70 max-w-2xl mx-auto leading-relaxed">
            Modelos desenvolvidos para diferentes tipos de negócio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-7 max-w-6xl mx-auto">
          {examples.map((example, index) => (
            <Card
              key={index}
              className="group overflow-hidden bg-white border-[#e5e5e5] hover:border-[#3B82F6] transition-all duration-300 hover:shadow-2xl hover:shadow-[#3B82F6]/10"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={example.image || "/placeholder.svg"}
                  alt={example.title}
                  width={1200}
                  height={750}
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  priority={false}
                />
              </div>
              <div className="p-6 space-y-4 mt-auto">
                <h3 className="text-xl font-semibold text-gray-900">{example.title}</h3>
                <p className="text-gray-600 leading-relaxed">{example.description}</p>

                  <Button
                      asChild
                      className="w-full bg-white text-black border border-border
                                hover:border-[#2563EB] hover:text-[#2563EB]
                                transition-colors"
                    >
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Conversar no WhatsApp
                      </a>
                    </Button>
              </div>

            </Card>
          ))}
        </div>
        {/*<div className="flex flex-col sm:flex-row gap-4">
                      <Button asChild size="lg" className="bg-[#25D366] hover:bg-[#20BA5A] text-white text-base">
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                          Fazer um Orçamento
                        </a>
                      </Button>
                    </div>*/}
      </div>
    </section>
  )
}