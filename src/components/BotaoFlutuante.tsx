import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { LinkWhatsApp } from "./LinkWhatsApp";

/**
 * Botão flutuante de WhatsApp. Some enquanto um canhoto (topo ou chamada final) está na tela:
 * ali já existe o botão principal, e no celular os dois ficariam um sobre o outro.
 */
export function BotaoFlutuante() {
  const [escondido, setEscondido] = useState(true);

  useEffect(() => {
    const visiveis = new Set<Element>();
    const obs = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) visiveis.add(e.target);
        else visiveis.delete(e.target);
      }
      setEscondido(visiveis.size > 0);
    });
    document.querySelectorAll("[data-canhoto]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <LinkWhatsApp
      inert={escondido}
      className={`fixed right-4 bottom-4 z-40 inline-flex min-h-14 items-center gap-3 bg-tinta px-5 py-3 font-display text-lg font-extrabold uppercase tracking-wide text-papel shadow-flutuante transition-[translate,opacity] duration-300 ease-(--ease-saida) hover:-translate-y-0.5 sm:right-6 sm:bottom-6 ${
        escondido ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"
      }`}
    >
      <MessageCircle aria-hidden className="size-6" strokeWidth={2.25} />
      Fale com a gente
    </LinkWhatsApp>
  );
}
