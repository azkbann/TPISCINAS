import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowDown, Droplets, Shield, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-pool.jpg"
          alt="Piscina cristalina mantida pela TPISCINAS"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[hsl(205,85%,15%)]/75" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[hsl(195,85%,75%)]/30 bg-[hsl(195,85%,75%)]/10 px-4 py-2">
            <Droplets className="h-4 w-4 text-[hsl(195,85%,75%)]" />
            <span className="text-sm font-medium text-[hsl(195,85%,75%)]">
              Especialistas em manutencao de piscinas
            </span>
          </div>

          <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl text-balance">
            Sua piscina sempre{" "}
            <span className="text-[hsl(195,85%,75%)]">cristalina</span> e
            impecavel
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl text-pretty">
            Ha mais de 10 anos cuidando da sua piscina com excelencia.
            Tratamento quimico, limpeza profunda e manutencao preventiva com
            profissionais qualificados.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              size="lg"
              className="gap-2 px-8 text-base"
              asChild
            >
              <a
                href="https://wa.me/5511977880877?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20manuten%C3%A7%C3%A3o%20de%20piscina."
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar Orcamento Gratis
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="gap-2 border-white/30 bg-transparent px-8 text-base text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="#galeria">Ver Nossos Trabalhos</Link>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              {
                icon: Shield,
                title: "+500",
                desc: "Piscinas atendidas",
              },
              {
                icon: Sparkles,
                title: "10+ anos",
                desc: "De experiencia",
              },
              {
                icon: Droplets,
                title: "100%",
                desc: "Satisfacao garantida",
              },
            ].map((stat) => (
              <div
                key={stat.title}
                className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-5 backdrop-blur-sm"
              >
                <stat.icon className="h-6 w-6 text-[hsl(195,85%,75%)]" />
                <span className="font-heading text-2xl font-bold text-white">
                  {stat.title}
                </span>
                <span className="text-sm text-white/60">{stat.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <Link
          href="#servicos"
          className="absolute bottom-10 animate-bounce text-white/60 transition-colors hover:text-white"
          aria-label="Rolar para servicos"
        >
          <ArrowDown className="h-6 w-6" />
        </Link>
      </div>
    </section>
  );
}
