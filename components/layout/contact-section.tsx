"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { ArrowRight } from "lucide-react"

const WHATSAPP_URL = "https://wa.me/5562982748001?text=Olá%2C%20gostaria%20de%20desenvolver%20meu%20site!"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Olá! Meu nome é ${formData.name}. ${formData.message}`
    const whatsappUrl = `https://wa.me/5562982748001?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="contato" className="section-light section-transition py-24 px-4">
      <div className="container mx-auto">
        <div className="max-w-2xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-on-light">Contato</h2>
            <p className="text-xl text-on-light/70">Entre em contato para criar seu site profissional</p>
          </div>

          <div className="space-y-8">
            <div className="text-center">
              <Button asChild size="lg" className="btn-green text-lg h-14 px-8 shadow-lg">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  Falar no WhatsApp
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#e5e5e5]"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-4 text-on-light/60">Ou preencha o formulário</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-on-light font-medium">
                  Nome
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Seu nome"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-white border-[#e5e5e5] text-on-light placeholder:text-on-light/50 h-12 focus:border-[#25d366] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="whatsapp" className="text-on-light font-medium">
                  WhatsApp
                </Label>
                <Input
                  id="whatsapp"
                  type="tel"
                  placeholder="(00) 00000-0000"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  required
                  className="bg-white border-[#e5e5e5] text-on-light placeholder:text-on-light/50 h-12 focus:border-[#25d366] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-on-light font-medium">
                  Mensagem
                </Label>
                <Textarea
                  id="message"
                  placeholder="Conte-me sobre seu projeto..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="bg-white border-[#e5e5e5] text-on-light placeholder:text-on-light/50 focus:border-[#25d366] transition-colors resize-none"
                />
              </div>

              <Button type="submit" className="w-full btn-green text-lg h-14 shadow-lg">
                <span className="flex items-center justify-center gap-2">
                  Enviar mensagem
                  <ArrowRight className="w-5 h-5" />
                </span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
