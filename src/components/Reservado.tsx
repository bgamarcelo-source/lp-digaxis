import type { ReactNode } from "react";

/** Formatos de material que a página reserva. */
const proporcoes = {
  larga: "aspect-[16/9]",
  paisagem: "aspect-[4/3]",
  "paisagem-baixa": "aspect-[3/2]",
  quadrada: "aspect-square",
  retrato: "aspect-[4/5]",
  vertical: "aspect-[9/16]",
} as const;
export type Proporcao = keyof typeof proporcoes;

type Props = {
  /** O que entra aqui, em poucas palavras. */
  titulo: string;
  /** Formato e de onde vem o material. */
  detalhe?: string;
  proporcao?: Proporcao;
  className?: string;
};

/**
 * Espaço reservado para material que o cliente ainda vai mandar (foto, vídeo, print, logo).
 * A moldura imprime o que vai entrar ali. Para achar todos: procurar por <Reservado.
 */
export function Reservado({ titulo, detalhe, proporcao = "paisagem", className = "" }: Props) {
  return (
    <div
      data-reservado={titulo}
      role="img"
      aria-label={`Espaço reservado: ${titulo}`}
      className={`reservado flex flex-col items-center justify-center gap-2 border-2 border-dashed border-current p-5 text-center ${proporcoes[proporcao]} ${className}`}
    >
      <Carimbo>Espaço reservado</Carimbo>
      <p className="max-w-[22ch] font-display text-xl font-bold uppercase leading-tight">{titulo}</p>
      {detalhe && <p className="max-w-[30ch] text-sm leading-snug opacity-80">{detalhe}</p>}
    </div>
  );
}

/** Carimbo de estado: o que está pendente leva marca, não só cor. */
export function Carimbo({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block -rotate-2 border-2 border-current px-2 py-0.5 font-display text-sm font-bold uppercase leading-none tracking-wider ${className}`}
    >
      {children}
    </span>
  );
}

/** Valor que a copy deixou em XX: mostra o carimbo até o cliente confirmar (preencher em src/config.ts). */
export function AConfirmar({ valor, rotulo }: { valor: string | null; rotulo: string }) {
  if (valor) return <>{valor}</>;
  return (
    <span data-a-confirmar={rotulo} className="whitespace-nowrap">
      <Carimbo className="align-middle">A confirmar</Carimbo>
      <span className="sr-only"> ({rotulo})</span>
    </span>
  );
}
