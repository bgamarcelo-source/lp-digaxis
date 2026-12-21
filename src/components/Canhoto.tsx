import { useId, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { marca } from "../config";
import { LinkWhatsApp } from "./LinkWhatsApp";

/** Hoje no fuso de quem está vendo, em aaaa-mm-dd (toISOString daria o dia em UTC). */
function hojeLocal() {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/**
 * Canhoto do ingresso: o campo da data (opcional) e o botão que abre o WhatsApp.
 * Vive sempre sobre o vinho.
 */
export function Canhoto({ rotuloBotao }: { rotuloBotao: string }) {
  const [data, setData] = useState("");
  const id = useId();

  return (
    <div data-canhoto className="destacavel sobre-vinho flex flex-col gap-4 text-papel md:gap-6">
      <p className="font-display text-2xl font-bold uppercase leading-none tracking-wide">{marca.areaAtendida}</p>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={id} className="font-display text-sm font-bold uppercase tracking-widest text-vinho-claro">
          Data da festa (opcional)
        </label>
        <input
          id={id}
          type="date"
          min={hojeLocal()}
          value={data}
          onChange={(e) => setData(e.target.value)}
          className="min-h-12 w-full appearance-none rounded-none border-0 border-b-2 border-papel bg-transparent pb-1.5 text-left font-display text-2xl font-bold tabular-nums text-papel [color-scheme:dark] focus-visible:outline-offset-4 md:text-3xl [&::-webkit-date-and-time-value]:text-left"
        />
      </div>

      <LinkWhatsApp
        data={data}
        className="group inline-flex min-h-14 items-center justify-between gap-4 bg-papel px-5 py-3 font-display text-xl font-extrabold uppercase leading-tight tracking-wide text-vinho transition-colors duration-200 hover:bg-vinho-claro"
      >
        {rotuloBotao}
        <ArrowUpRight
          aria-hidden
          className="size-6 shrink-0 transition-transform duration-300 ease-(--ease-saida) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={2.5}
        />
      </LinkWhatsApp>
      <p className="-mt-3 text-sm text-vinho-claro">
        Abre o WhatsApp com a mensagem pronta. Atendimento {marca.horarioAtendimento}.
      </p>
    </div>
  );
}
