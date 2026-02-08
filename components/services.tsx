import Image from "next/image";
import { Droplets, FlaskConical, Wrench, CalendarCheck, Waves, Timer, Zap } from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Limpeza Completa",
    description:
      "Aspiracao, escovacao de paredes e bordas, limpeza de filtros e retirada de detritos para uma piscina impecavel.",
    image: "/images/service-cleaning.jpg",
  },
  {
    icon: FlaskConical,
    title: "Tratamento Quimico",
    description:
      "Analise e balanceamento do pH, cloro, alcalinidade e outros parametros quimicos para agua saudavel e cristalina.",
    image: "/images/service-chemical.jpg",
  },
  {
    icon: Wrench,
    title: "Manutencao de Equipamentos",
    description:
      "Revisao e reparo de bombas, filtros, aquecedores e sistemas de automacao para funcionamento perfeito.",
    image: "/images/service-equipment.jpg",
  },
  {
    icon: CalendarCheck,
    title: "Manutencao Preventiva",
    description:
      "Planos semanais e mensais de manutencao para manter sua piscina sempre em condicoes ideais.",
    image: "/images/service-preventive.jpg",
  },
  {
    icon: Waves,
    title: "Recuperacao de Piscinas",
    description:
      "Tratamento de choque, recuperacao de agua verde e restauracao completa de piscinas abandonadas.",
    image: "/images/service-recovery.jpg",
  },
];

export function Services() {
  return (
    <section id="servicos" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Nossos Servicos
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Tudo que sua piscina precisa em um so lugar
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Oferecemos uma gama completa de servicos para manter sua piscina
            sempre perfeita, com profissionais treinados e equipamentos de
            primeira linha.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-lg hover:shadow-primary/5 ${
                services.length === 5 && index >= 3 ? "md:col-span-1 lg:col-span-1" : ""
              }`}
            >
              {service.image ? (
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[hsl(205,85%,15%)]/40" />
                  <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <service.icon className="h-6 w-6" />
                  </div>
                </div>
              ) : (
                <div className="flex h-48 items-center justify-center bg-secondary">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <service.icon className="h-8 w-8" />
                  </div>
                </div>
              )}
              <div className="p-6">
                <h3 className="font-heading text-lg font-semibold text-card-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
