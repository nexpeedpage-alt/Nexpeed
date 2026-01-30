"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

const WHATSAPP_URL = "https://wa.me/5562982748001?text=Olá%2C%20gostaria%20de%20desenvolver%20meu%20site!"

export function Hero() {
  const scrollToExamples = () => {
    const element = document.getElementById("exemplos")
    if (element) element.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="
        px-4
        pt-24 pb-20
        md:pt-28 md:pb-24
        lg:pt-74 lg:pb-74
        bg-gradient-to-b from-[#020617] via-[#0F172A] to-[#020617]
      "
    >
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-foreground leading-tight text-balance">
                Sites modernos para negócios que querem resultado
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Criação de sites profissionais, rápidos e focados em conversão.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-[#25D366] hover:bg-[#20BA5A] text-white text-base"
              >
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  Solicitar Orçamento
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="text-base bg-transparent"
                onClick={scrollToExamples}
              >
                Ver Portfólios
              </Button>
            </div>

            <p className="text-sm md:text-base text-muted-foreground/80">
              Entrega em até 7 dias • SEO básico • WhatsApp integrado
            </p>
          </div>

          {/* Right Visual */}
          <div className="">
            <Image
              src="/landnutrihero.png"
              alt="Website mockup"
              width={1200}
              height={1100}
              priority
              className="
                w-full
                max-w-[85%] md:max-w-[700px] lg:max-w-[820px]
                h-auto
                rounded-2xl
                mx-auto
                shadow-[0_0_40px_rgba(255,255,255,0.18)]
                transition-transform duration-300
                hover:scale-[1.02]
              "
            />
          </div>
        </div>
      </div>
    </section>
  )
}
