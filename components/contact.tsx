"use client";

import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_LINK =
  "https://wa.me/5511977880877?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20manuten%C3%A7%C3%A3o%20de%20piscina.";

const contactInfo = [
  {
    icon: Phone,
    label: "WhatsApp",
    value: "(11) 9 7788-0877",
    href: WHATSAPP_LINK,
    external: true,
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "tielfelixfelixfelix@gmail.com",
    href: "mailto:tielfelixfelixfelix@gmail.com",
    external: false,
  },
  {
    icon: MapPin,
    label: "Endereco",
    value: "Sao Paulo e Regiao Metropolitana",
    href: null,
    external: false,
  },
  {
    icon: Clock,
    label: "Horario",
    value: "Seg a Sex: 8h - 18h",
    href: null,
    external: false,
  },
];

export function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden bg-[hsl(205,85%,15%)] py-24">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-1/2 -left-1/4 h-[800px] w-[800px] rounded-full bg-[hsl(195,85%,75%)]" />
        <div className="absolute -bottom-1/2 -right-1/4 h-[600px] w-[600px] rounded-full bg-[hsl(200,80%,40%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-[hsl(195,85%,75%)]">
              Contato
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white md:text-4xl text-balance">
              Solicite seu orcamento sem compromisso
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/70 text-pretty">
              Entre em contato conosco para um orcamento gratuito. Nossa equipe
              esta pronta para atender voce e cuidar da sua piscina.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <item.icon className="h-5 w-5 text-[hsl(195,85%,75%)]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white/50">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="text-sm font-medium text-white transition-colors hover:text-[hsl(195,85%,75%)]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-white">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="mt-10">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl bg-green-600 px-6 py-4 text-base font-semibold text-white shadow-lg transition-colors hover:bg-green-700"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chamar no WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
            <h3 className="font-heading text-xl font-semibold text-white">
              Envie sua mensagem
            </h3>
            <p className="mt-2 text-sm text-white/60">
              Preencha o formulario abaixo e retornaremos em ate 24 horas.
            </p>

            <form className="mt-6 flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm font-medium text-white/70">
                    Nome completo
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Seu nome"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[hsl(195,85%,75%)] focus:ring-1 focus:ring-[hsl(195,85%,75%)]"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1 block text-sm font-medium text-white/70">
                    Telefone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="(00) 00000-0000"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[hsl(195,85%,75%)] focus:ring-1 focus:ring-[hsl(195,85%,75%)]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium text-white/70">
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[hsl(195,85%,75%)] focus:ring-1 focus:ring-[hsl(195,85%,75%)]"
                />
              </div>

              <div>
                <label htmlFor="service" className="mb-1 block text-sm font-medium text-white/70">
                  Servico desejado
                </label>
                <select
                  id="service"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[hsl(195,85%,75%)] focus:ring-1 focus:ring-[hsl(195,85%,75%)]"
                >
                  <option value="" className="bg-[hsl(205,85%,15%)] text-white">Selecione um servico</option>
                  <option value="limpeza" className="bg-[hsl(205,85%,15%)] text-white">Limpeza Completa</option>
                  <option value="quimico" className="bg-[hsl(205,85%,15%)] text-white">Tratamento Quimico</option>
                  <option value="equipamentos" className="bg-[hsl(205,85%,15%)] text-white">Manutencao de Equipamentos</option>
                  <option value="preventiva" className="bg-[hsl(205,85%,15%)] text-white">Manutencao Preventiva</option>
                  <option value="recuperacao" className="bg-[hsl(205,85%,15%)] text-white">Recuperacao de Piscina</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium text-white/70">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Descreva o que precisa..."
                  className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[hsl(195,85%,75%)] focus:ring-1 focus:ring-[hsl(195,85%,75%)]"
                />
              </div>

              <Button size="lg" className="mt-2 w-full text-base">
                Enviar Mensagem
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
