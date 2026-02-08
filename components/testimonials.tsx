import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Roberto Almeida",
    location: "Alphaville, SP",
    text: "A TPISCINAS transformou minha piscina que estava verde ha meses. Em poucos dias ficou cristalina. Servico impecavel e equipe muito profissional.",
    rating: 5,
  },
  {
    name: "Maria Fernandes",
    location: "Granja Viana, SP",
    text: "Contratei o plano mensal e nao me arrependo. Minha piscina esta sempre impecavel sem que eu precise me preocupar com nada. Recomendo demais!",
    rating: 5,
  },
  {
    name: "Carlos Eduardo",
    location: "Tambore, SP",
    text: "Excelente trabalho na troca do sistema de filtracao. A equipe foi pontual, organizada e deixou tudo funcionando perfeitamente. Nota 10!",
    rating: 5,
  },
  {
    name: "Ana Paula Santos",
    location: "Moema, SP",
    text: "Depois de testar varias empresas, finalmente encontrei a TPISCINAS. Profissionalismo, pontualidade e resultado garantido. Sao os melhores!",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Depoimentos
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            O que nossos clientes dizem
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            A satisfacao dos nossos clientes e a nossa maior conquista. Confira
            alguns depoimentos de quem ja experimentou nossos servicos.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-2xl border border-border bg-card p-8 transition-shadow hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={`star-${testimonial.name}-${i}`}
                    className="h-5 w-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <blockquote className="mt-4 text-base leading-relaxed text-card-foreground">
                {`"${testimonial.text}"`}
              </blockquote>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <span className="font-heading text-sm font-bold">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-card-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
