"use client"

import { MessageCircle } from "lucide-react"

const WHATSAPP_URL = "https://wa.me/5562982748001?text=Olá%2C%20gostaria%20de%20desenvolver%20meu%20site!"

export function FloatingWhatsapp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366]/90 hover:bg-[#25D366] text-white rounded-full shadow-lg transition-all duration-300 hover:scale-110"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  )
}
