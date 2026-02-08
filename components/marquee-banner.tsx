"use client";

const items = [
  "LIMPEZA DE PISCINAS",
  "TRATAMENTO QUIMICO",
  "MANUTENCAO PREVENTIVA",
  "RECUPERACAO DE AGUA VERDE",
  "INSTALACAO DE EQUIPAMENTOS",
];

export function MarqueeBanner() {
  return (
    <div className="overflow-hidden bg-primary py-3">
      <div className="flex animate-[marquee_25s_linear_infinite] gap-8 whitespace-nowrap">
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-primary-foreground"
          >
            <span>{item}</span>
            <span className="text-primary-foreground/40" aria-hidden="true">
              ///
            </span>
          </span>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-33.33%);
          }
        }
      `}</style>
    </div>
  );
}
