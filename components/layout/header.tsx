"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image"


const WHATSAPP_URL = "https://wa.me/5562982748001?text=Olá%2C%20gostaria%20de%20desenvolver%20meu%20site!"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id)
    if (element) element.scrollIntoView({ behavior: "smooth" })
    setIsMobileMenuOpen(false)
  }, [])

  useEffect(() => {
    let ticking = false

    const onScroll = () => {
      if (ticking) return
      ticking = true

      window.requestAnimationFrame(() => {
        const next = window.scrollY > 20
        setIsScrolled((prev) => (prev === next ? prev : next))
        ticking = false
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll) 
  }, [])

  const solidHeader = isScrolled || isMobileMenuOpen


  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
  bg-[#020617]/70 backdrop-blur-md border-b border-white/10
  ${solidHeader ? "bg-[#020617]/85" : ""}`}
    >
      <div className="px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">
          <button
              onClick={() => scrollToSection("home")}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Image
                src="/nexpeedlogobranco.png"
                alt="Nexpeed"
                width={240}
                height={80}
                className="w-25 h-auto"
              />
            </button>
          

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            <button
              onClick={() => scrollToSection("home")}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("exemplos")}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Portfólio
            </button>
            <button
              onClick={() => scrollToSection("vantagens")}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Vantagens
            </button>
            <button
              onClick={() => scrollToSection("contato")}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Contato
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <Button asChild className="hidden md:inline-flex bg-[#25D366] hover:bg-[#20BA5A] text-white">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Solicitar Orçamento
              </a>
            </Button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("home")}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("exemplos")}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Exemplos
              </button>
              <button
                onClick={() => scrollToSection("vantagens")}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Vantagens
              </button>
              <button
                onClick={() => scrollToSection("contato")}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Contato
              </button>
              <Button asChild className="bg-[#25D366] hover:bg-[#20BA5A] text-white w-full">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  Solicitar Orçamento
                </a>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
