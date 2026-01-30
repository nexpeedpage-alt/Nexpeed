"use client"

import Image from "next/image"
import { Instagram, Linkedin } from "lucide-react"

const WHATSAPP_URL =
  "https://wa.me/5562982748001?text=Olá%2C%20gostaria%20de%20desenvolver%20meu%20site!"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background px-4">
      <div className="container mx-auto py-14">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Empresa */}
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-widest text-foreground/80">
              EMPRESA
            </p>

            <a href="#home" className="inline-flex hover:opacity-90 transition-opacity">
              <Image
                src="/nexpeedlogobranco.png"
                alt="Nexpeed"
                width={240}
                height={80}
                className="w-30 h-auto"
              />
            </a>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Criação de sites profissionais, rápidos e focados em conversão.
            </p>
          </div>

          {/* Navegação */}
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-widest text-foreground/80">
              NAVEGAÇÃO
            </p>

            <div className="flex flex-col gap-2 text-sm">
              <a href="#home" className="text-muted-foreground hover:text-foreground transition-colors">
                Início
              </a>
              <a href="#exemplos" className="text-muted-foreground hover:text-foreground transition-colors">
                Portfólio
              </a>
              <a href="#vantagens" className="text-muted-foreground hover:text-foreground transition-colors">
                Vantagens
              </a>
              <a href="#contato" className="text-muted-foreground hover:text-foreground transition-colors">
                Contato
              </a>
            </div>
          </div>

          {/* Redes sociais */}
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-widest text-foreground/80">
              REDES SOCIAIS
            </p>

            <div className="flex flex-col gap-2 text-sm">
              <a
                href="https://www.instagram.com/nexpeed_/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Instagram size={16} />
                Instagram
              </a>
            </div>
          </div>

          {/* Contato */}
          <div className="space-y-4 md:text-right">
            <p className="text-xs font-semibold tracking-widest text-foreground/80">
              CONTATO
            </p>

            <div className="flex flex-col gap-2 text-sm">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                WhatsApp
              </a>

              {/* Se tiver email, coloca aqui */}
              <a
                href="mailto:contato@nexpeed.com.br"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                contato@nexpeed.com.br
              </a>

              <p className="text-muted-foreground">
                Goiânia - GO
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Nexpeed. Todos os direitos reservados.
          </p>

          <p className="text-xs text-muted-foreground">
            Entrega em até 7 dias • SEO básico • WhatsApp integrado
          </p>
        </div>
      </div>
    </footer>
  )
}
