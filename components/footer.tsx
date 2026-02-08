import Link from "next/link";
import { Droplets } from "lucide-react";

const footerLinks = [
  {
    title: "Servicos",
    links: [
      { label: "Limpeza Completa", href: "#servicos" },
      { label: "Tratamento Quimico", href: "#servicos" },
      { label: "Manutencao de Equipamentos", href: "#servicos" },
      { label: "Manutencao Preventiva", href: "#servicos" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Galeria", href: "#galeria" },
      { label: "Transformacoes", href: "#transformacoes" },
      { label: "Depoimentos", href: "#depoimentos" },
      { label: "Contato", href: "#contato" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Droplets className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-heading text-xl font-bold tracking-tight text-foreground">
                TPISCINAS
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Especialistas em manutencao de piscinas ha mais de 10 anos.
              Qualidade, confianca e excelencia no cuidado da sua piscina.
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
                {group.title}
              </h4>
              <ul className="mt-4 flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row">
          <p className="text-xs text-muted-foreground">
            2025 TPISCINAS. Todos os direitos reservados.
          </p>
          <p className="text-xs text-muted-foreground">
            contato: tielfelixfelixfelix@gmail.com | (11) 9 7788-0877
          </p>
        </div>
      </div>
    </footer>
  );
}
