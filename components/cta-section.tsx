import Link from "next/link"
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const WHATSAPP_LINK =
  "https://wa.me/5511977880877?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20manuten%C3%A7%C3%A3o%20de%20piscina.";

const benefits = [
  "Orcamento gratis e sem compromisso",
  "Profissionais certificados e treinados",
  "Produtos de alta qualidade e seguros",
  "Atendimento rapido e pontual",
  "Garantia de satisfacao em todos os servicos",
  "Planos personalizados para sua necessidade",
];

export function CtaSection() {
  return (
    <section className="bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Por que nos escolher
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
              Qualidade e confianca que fazem a diferenca
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
              Na TPISCINAS, cada detalhe importa. Trabalhamos com equipamentos
              de primeira linha e produtos certificados para entregar o melhor
              resultado.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span className="text-sm font-medium text-foreground">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 rounded-2xl bg-primary p-10 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h3 className="font-heading text-2xl font-bold text-primary-foreground">
              Pronto para transformar sua piscina?
            </h3>
            <p className="mt-2 text-primary-foreground/80">
              Fale conosco agora e receba seu orcamento em ate 24 horas.
            </p>
          </div>
          <Button
            size="lg"
            variant="secondary"
            className="shrink-0 px-8 text-base font-semibold"
            asChild
          >
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              Solicitar Orcamento
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
