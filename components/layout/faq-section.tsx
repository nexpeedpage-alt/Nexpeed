"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    question: "Quanto tempo leva para desenvolver uma landing page?",
    answer:
      "Em média, 3 a 7 dias, dependendo da complexidade do projeto e da rapidez no envio das informações. Projetos mais simples podem ser entregues ainda mais rápido.",
  },
  {
    question: "O site funciona bem no celular?",
    answer:
      "Sim. Todas as landing pages são 100% responsivas, pensadas primeiro para mobile, garantindo boa experiência em qualquer dispositivo.",
  },
  {
    question: "O site já vem integrado com WhatsApp?",
    answer:
      "Sim. A landing já é entregue com botões estratégicos de WhatsApp, pensados para aumentar o número de contatos e conversões.",
  },
  {
    question: "Posso solicitar ajustes após a entrega?",
    answer:
      "Sim. Após a entrega, o cliente tem até 60 dias para solicitar ajustes, como textos, cores e pequenas alterações visuais, sem custo adicional.",
  },
  {
    question: "Vocês cuidam de hospedagem e domínio?",
    answer:
      "Posso orientar e auxiliar na escolha, mas o domínio e a hospedagem ficam sempre no nome do cliente, garantindo total controle do site.",
  },
  {
    question: "A landing page ajuda realmente a gerar mais contatos?",
    answer:
      "Sim. O foco é conversão: layout limpo, mensagens claras e chamadas para ação bem posicionadas. Tudo pensado para transformar visitantes em contatos.",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="section-dark section-transition py-24 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-on-dark">PERGUNTAS FREQUENTES</h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#222222] border border-[#333333] rounded-xl overflow-hidden transition-all duration-300 hover:border-[#3B82F6] hover:bg-blue-translucent"
            >
              <button
                onClick={() => toggleQuestion(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/50 rounded-xl"
              >
                <span className="text-lg font-medium text-on-dark pr-4">{faq.question}</span>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <Minus className="w-6 h-6 text-[#3B82F6]" />
                  ) : (
                    <Plus className="w-6 h-6 text-[#3B82F6]" />
                  )}
                </div>
              </button>

              <div
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6 text-on-dark/70 leading-relaxed">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
