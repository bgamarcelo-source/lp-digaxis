import type { ReactNode } from "react";
import { linkWhatsApp } from "../config";

/** Link que abre o WhatsApp em nova aba com a mensagem pronta (e a data, quando houver). */
export function LinkWhatsApp({
  data = "",
  className,
  children,
}: {
  data?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={linkWhatsApp(data)} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
