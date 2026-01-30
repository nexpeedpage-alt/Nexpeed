import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const WHATSAPP_URL = "https://wa.me/5562982748001?text=Olá%2C%20gostaria%20de%20desenvolver%20meu%20site!"

export function MidCta() {
  return (
    <section className="section-light section-transition py-24 px-4">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center space-y-8  rounded-2xl p-12 border-2 border-blue-500/30 shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold text-on-light text-balance">
            Gostou de algum modelo? Posso adaptar para o seu negócio.
          </h2>
          <p className="text-lg text-on-light/70">Entre em contato e vamos transformar sua presença online</p>
          <Button asChild size="lg" className="btn-green text-lg h-14 px-8 shadow-lg">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              Falar no WhatsApp
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
