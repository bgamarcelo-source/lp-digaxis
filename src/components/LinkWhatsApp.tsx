import type { ReactNode } from "react";
import { linkWhatsApp } from "../config";

/** Link que abre o WhatsApp em nova aba com a mensagem pronta (mais a data e a ativação, quando houver). */
export function LinkWhatsApp({
  data,
  ativacao,
  className,
  "aria-label": ariaLabel,
  inert,
  children,
}: {
  data?: string;
  ativacao?: string;
  className?: string;
  "aria-label"?: string;
  /** Fora do teclado e da leitura de tela enquanto estiver escondido. */
  inert?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      inert={inert}
      href={linkWhatsApp({ data, ativacao })}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </a>
  );
}
