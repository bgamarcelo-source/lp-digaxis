import { MessageCircle } from "lucide-react";
import { LinkWhatsApp } from "./LinkWhatsApp";

/** Botão flutuante de WhatsApp, visível em todas as dobras. */
export function BotaoFlutuante() {
  return (
    <LinkWhatsApp className="fixed right-4 bottom-4 z-40 inline-flex min-h-14 items-center gap-3 bg-tinta px-5 py-3 font-display text-lg font-extrabold uppercase tracking-wide text-papel shadow-flutuante transition-transform duration-300 ease-(--ease-saida) hover:-translate-y-0.5 sm:right-6 sm:bottom-6">
      <MessageCircle aria-hidden className="size-6" strokeWidth={2.25} />
      Fale com a gente
    </LinkWhatsApp>
  );
}
