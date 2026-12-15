import type { ReactNode } from "react";
import { linkWhatsApp } from "../config";

/** Link que abre o WhatsApp em nova aba com a mensagem pronta (mais a data e a ativação, quando houver). */
export function LinkWhatsApp({
  data,
  ativacao,
  className,
  "aria-label": ariaLabel,
  children,
}: {
  data?: string;
  ativacao?: string;
  className?: string;
  "aria-label"?: string;
  children: ReactNode;
}) {
  return (
    <a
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
