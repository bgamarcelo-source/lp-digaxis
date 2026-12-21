import { useState, type ReactNode } from "react";
import { ArrowRight, Clock, Pause, Play, UsersRound } from "lucide-react";
import { BotaoFlutuante } from "./components/BotaoFlutuante";
import { Canhoto } from "./components/Canhoto";
import { LinkWhatsApp } from "./components/LinkWhatsApp";
import { AConfirmar } from "./components/Reservado";
import { config, marca, marcas, midia } from "./config";

/**
 * Ordem de empilhamento das dobras: as de cima ficam por cima, para o picote (furos na base)
 * mostrar a dobra seguinte.
 */
const camada = (ordem: number) => ({ zIndex: 20 - ordem });

/** Uma dobra comum: bilhete inteiro numa cor, com picote na base. */
function Dobra({
  ordem,
  tom,
  rotulo,
  children,
}: {
  ordem: number;
  tom: "papel" | "vinho";
  rotulo: string;
  children: ReactNode;
}) {
  const cor = tom === "vinho" ? "sobre-vinho bg-vinho text-papel" : "bg-papel text-tinta";
  return (
    <section aria-label={rotulo} style={camada(ordem)} className={`picote relative ${cor}`}>
      <div className="mx-auto w-full max-w-6xl px-5 pt-20 pb-24 sm:px-8 md:pt-28 md:pb-32">{children}</div>
    </section>
  );
}

/**
 * O ingresso com canhoto (topo e chamada final): corpo branco à esquerda, picote vertical e o
 * canhoto vinho à direita, que vai até a borda da tela.
 * `foto` é a impressão da cabine presa no canhoto: no computador fica em cima do canhoto, à vista na
 * primeira tela; no celular desce para depois do botão, para o botão continuar na primeira tela.
 */
function Ingresso({
  ordem,
  rotulo,
  picote,
  texto,
  rotuloBotao,
  foto,
}: {
  ordem: number;
  rotulo: string;
  picote: boolean;
  texto: ReactNode;
  rotuloBotao: string;
  foto?: ReactNode;
}) {
  return (
    <section aria-label={rotulo} style={camada(ordem)} className={`ingresso relative bg-papel ${picote ? "picote" : ""}`}>
      <div className="mx-auto grid max-w-6xl md:grid-cols-[1fr_auto_var(--largura-canhoto)] md:grid-rows-[auto_1fr]">
        <div className="picote-celular flex flex-col justify-center gap-4 bg-papel px-5 pt-6 pb-8 sm:px-8 md:bg-transparent md:col-start-1 md:row-span-2 md:row-start-1 md:gap-8 md:py-20">
          {texto}
        </div>
        <div aria-hidden className="picote-vertical hidden text-linha md:col-start-2 md:row-span-2 md:row-start-1 md:block" />
        <div
          className={`bg-vinho px-5 pt-6 sm:px-8 md:col-start-3 md:flex md:flex-col ${
            foto ? "pb-10 md:row-start-2 md:justify-start md:pt-8 md:pb-16" : "pb-12 md:row-span-2 md:row-start-1 md:justify-center md:py-20"
          }`}
        >
          <Canhoto rotuloBotao={rotuloBotao} />
        </div>
        {foto && (
          <div className="bg-vinho px-5 pb-16 sm:px-8 md:col-start-3 md:row-start-1 md:pt-12 md:pb-0">
            <Impressao>{foto}</Impressao>
          </div>
        )}
      </div>
    </section>
  );
}

/** Moldura de foto impressa na cabine: margem branca de papel, levemente torta, presa no canhoto. */
function Impressao({ children }: { children: ReactNode }) {
  return <figure className="impressao bg-papel p-3 pb-4 text-tinta-suave shadow-flutuante">{children}</figure>;
}

function Titulo({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-display text-titulo font-extrabold uppercase ${className}`}>{children}</h2>;
}

/** Foto real de festa, em public/fotos. A proporção vem do próprio arquivo, salvo `className`. */
function Foto({
  arquivo,
  alt,
  className = "",
  primeira = false,
  inteira = false,
}: {
  arquivo: string;
  alt: string;
  className?: string;
  /** Foto da primeira tela: carrega na hora, sem esperar a rolagem. */
  primeira?: boolean;
  /** Mostra a imagem inteira, sem cortar (prints). */
  inteira?: boolean;
}) {
  return (
    <img
      src={midia(`fotos/${arquivo}.webp`)}
      alt={alt}
      loading={primeira ? "eager" : "lazy"}
      fetchPriority={primeira ? "high" : "auto"}
      decoding="async"
      className={`block w-full ${inteira ? "h-auto" : "object-cover"} ${className}`}
    />
  );
}

/** Faixa de logos rolando de lado, com botão para pausar (teclado e toque também precisam parar). */
function FaixaDeMarcas() {
  const [pausada, setPausada] = useState(false);
  const n = marcas.length;
  return (
    <div className="mt-6">
      <div className="faixa overflow-hidden border-y-2 border-dashed border-papel/50 py-6" data-pausada={pausada}>
        <ul className="faixa-rolando flex w-max gap-4" aria-label="Marcas que já fizeram evento com a DigaXis">
          {[...marcas, ...marcas].map((m, i) => (
            <li
              key={i}
              aria-hidden={i >= n}
              className={`grid h-20 w-44 shrink-0 place-items-center px-4 py-3 ${m.escuro ? "bg-tinta" : "bg-papel"}`}
            >
              <img
                src={midia(`marcas/${m.arquivo}.png`)}
                alt={i >= n ? "" : m.nome}
                loading="lazy"
                decoding="async"
                className="max-h-14 max-w-full object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setPausada((p) => !p)}
        aria-pressed={pausada}
        className="mt-3 inline-flex min-h-11 items-center gap-2 font-display text-sm font-bold uppercase tracking-wide text-vinho-claro hover:text-papel"
      >
        {pausada ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
        {pausada ? "Continuar a faixa" : "Pausar a faixa"}
      </button>
    </div>
  );
}

const ativacoes: { nome: string; texto: ReactNode }[] = [
  { nome: "Cabine de fotos", texto: "Os convidados fazem pose e saem com a foto impressa na hora." },
  { nome: "Cabine inflável com LED", texto: "Cabe a turma toda, até 10 pessoas." },
  { nome: "Plataforma 360", texto: "A câmera gira em volta do convidado e o vídeo sai pronto para postar." },
  { nome: "Espelho mágico", texto: "O espelho tira a foto e imprime na hora." },
  { nome: "Totem", texto: <AConfirmar valor={config.descricoes.totem} rotulo="como funciona o Totem" /> },
  {
    nome: "Storymaker",
    texto: <AConfirmar valor={config.descricoes.storymaker} rotulo="como funciona o Storymaker" />,
  },
  { nome: "Álbum dedicatória", texto: "O convidado cola a foto e deixa um recado para quem fez a festa." },
  { nome: "Máquina de pelúcias e brindes", texto: "Cada convidado tenta pegar a sua lembrança." },
];

/** Fotos reais (banco de imagens do cliente, 18/12/2026), em public/fotos. */
const portfolio: { arquivo: string; legenda: string }[] = [
  { arquivo: "moldura-brandt", legenda: "Confraternização de empresa com moldura da marca" },
  { arquivo: "aniversario-infantil", legenda: "Aniversário infantil" },
  { arquivo: "cabine-grupo-inglaterra", legenda: "Cabine personalizada para os 25 anos de uma empresa" },
  { arquivo: "album-dedicatoria", legenda: "Álbum dedicatória com fotos e recados" },
  { arquivo: "maquina-principia", legenda: "Máquina de brindes em evento de marca" },
  { arquivo: "cabine-e-espelho", legenda: "Cabine de fotos e espelho mágico lado a lado" },
  { arquivo: "moldura-coco-bambu", legenda: "Foto impressa com moldura de restaurante" },
];

/** Prints reais de clientes (pasta Feedbacks), sem nome nem número de quem mandou. */
const depoimentos = [
  {
    tipo: "Casamento",
    foto: { arquivo: "casamento", alt: "Noivos na cabine de fotos da DigaXis" },
    print: { arquivo: "print-casamento", alt: "Mensagem da noiva: foi impecável, estão de parabéns, excelente trabalho" },
  },
  {
    tipo: "Festa",
    foto: { arquivo: "15-anos", alt: "Aniversariante com pelúcia ao lado da máquina de pelúcias" },
    print: {
      arquivo: "print-festa",
      alt: "Mensagem de cliente: a cabine foi um sucesso total, o álbum com recados foi um presente emocionante e a máquina de ursinhos foi o diferencial",
    },
  },
];

const { numeros } = config;
const indicadores = [
  { valor: numeros.cidades === null ? null : `+${numeros.cidades}`, rotulo: "cidades atendidas" },
  { valor: numeros.eventos === null ? null : `+${numeros.eventos}`, rotulo: "eventos realizados" },
  {
    valor: numeros.milFotosImpressas === null ? null : `+${numeros.milFotosImpressas} mil`,
    rotulo: "fotos impressas",
  },
];

export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-tinta focus:px-4 focus:py-2 focus:text-papel"
      >
        Pular para o conteúdo
      </a>

      {/* Aviso de rascunho: sai na versão para o ar. */}
      <div className="bg-tinta px-5 py-2.5 text-center text-sm text-papel">
        Rascunho para aprovação. Os carimbos "a confirmar" aguardam os números do cliente.
      </div>

      <header className="relative z-30 border-b border-linha bg-papel">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <img src={midia("logo-digaxis.svg")} alt={marca.nome} width={175} height={50} className="h-11 w-auto sm:h-12" />
          <LinkWhatsApp className="hidden items-center gap-2 font-display text-lg font-bold uppercase tracking-wide underline decoration-2 underline-offset-4 hover:text-vinho sm:inline-flex">
            Reserve sua data agora
            <ArrowRight aria-hidden className="size-5" />
          </LinkWhatsApp>
        </div>
      </header>

      <main id="conteudo">
        {/* 01 · Topo */}
        <Ingresso
          ordem={0}
          rotulo="Topo"
          picote
          rotuloBotao="Ver se minha data está livre no WhatsApp"
          texto={
            <>
              <h1 className="font-display text-hero font-extrabold uppercase">
                Cabine de fotos, espelho mágico e plataforma 360{" "}
                <span className="text-vinho">em Londrina e região</span>
              </h1>
              <p className="max-w-[38ch] text-xl font-semibold leading-snug md:text-2xl">
                Seus convidados já viram cabine de fotos. Ainda não viram essas.
              </p>
              <p className="max-w-[40ch] text-lg leading-snug text-tinta-suave md:text-xl">
                A equipe da DigaXis monta, opera e cuida dos convidados a festa inteira. Você só aproveita.
              </p>
            </>
          }
          foto={
            <Foto
              arquivo="topo-cabine"
              alt="Grupo de amigas mandando beijo dentro da cabine de fotos da DigaXis"
              className="aspect-[3/2]"
              primeira
            />
          }
        />

        {/* 02 · 12 anos e marcas */}
        <Dobra ordem={2} tom="vinho" rotulo="12 anos e marcas">
          <Titulo className="max-w-[16ch]">Há 12 anos nas festas de Londrina e de todo o norte do Paraná</Titulo>
          <dl className="mt-14 grid gap-px border-y-2 border-papel/40 sm:grid-cols-3">
            {indicadores.map((n) => (
              <div key={n.rotulo} className="flex flex-col-reverse justify-end gap-3 py-8 sm:px-6 sm:first:pl-0">
                <dt className="font-display text-xl font-bold uppercase tracking-wide text-vinho-claro">{n.rotulo}</dt>
                <dd className="min-h-14 font-display text-6xl font-extrabold tabular-nums leading-none">
                  <AConfirmar valor={n.valor} rotulo={n.rotulo} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-[44ch] text-xl leading-snug">Atendemos festas e eventos em todo o norte do Paraná.</p>

          <h3 className="mt-20 font-display text-2xl font-bold uppercase tracking-wide">
            Marcas que já fizeram evento com a DigaXis
          </h3>
          <FaixaDeMarcas />
        </Dobra>

        {/* 03 · Ativações: a programação da festa, linha a linha. */}
        <Dobra ordem={3} tom="papel" rotulo="Ativações">
          <div className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
            <div className="md:sticky md:top-10 md:self-start">
              <Titulo>Escolha a ativação perfeita para a sua festa</Titulo>
              <p className="mt-6 max-w-[34ch] text-xl leading-snug text-tinta-suave">
                Confira todas as opções e monte o combo do seu jeito.
              </p>
              <LinkWhatsApp className="group mt-10 inline-flex min-h-14 items-center gap-4 bg-vinho px-6 py-3 font-display text-xl font-extrabold uppercase tracking-wide text-papel transition-colors duration-200 hover:bg-vinho-escuro">
                Quero montar meu combo
                <ArrowRight
                  aria-hidden
                  className="size-6 transition-transform duration-300 ease-(--ease-saida) group-hover:translate-x-1"
                  strokeWidth={2.5}
                />
              </LinkWhatsApp>
            </div>
            <ul className="border-t-2 border-tinta">
              {ativacoes.map((a) => (
                <li
                  key={a.nome}
                  className="grid gap-1.5 border-b border-linha py-6 sm:grid-cols-[13rem_1fr] sm:gap-x-6 sm:gap-y-3"
                >
                  <h3 className="font-display text-2xl font-extrabold uppercase leading-none tracking-wide text-vinho">
                    {a.nome}
                  </h3>
                  <div className="text-lg leading-snug">{a.texto}</div>
                  <LinkWhatsApp
                    ativacao={a.nome}
                    aria-label={`Quero ${a.nome} na festa: falar no WhatsApp`}
                    className="group -ml-0.5 inline-flex min-h-11 items-center gap-2 justify-self-start font-display text-lg font-bold uppercase tracking-wide text-tinta underline decoration-vinho decoration-2 underline-offset-4 hover:text-vinho sm:col-start-2"
                  >
                    Quero na festa
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform duration-300 ease-(--ease-saida) group-hover:translate-x-1"
                      strokeWidth={2.5}
                    />
                  </LinkWhatsApp>
                </li>
              ))}
            </ul>
          </div>
        </Dobra>

        {/* 04 · Portfólio */}
        <Dobra ordem={4} tom="vinho" rotulo="Portfólio">
          <Titulo className="max-w-[14ch]">Festas que já passaram por aqui</Titulo>
          <p className="mt-6 max-w-[44ch] text-xl leading-snug">
            15 anos, casamentos, aniversários e eventos de empresa em Londrina e região.
          </p>
          <div className="mt-14 columns-2 gap-4 md:columns-3 md:gap-6 lg:columns-4 [&>*]:mb-4 md:[&>*]:mb-6">
            {portfolio.map((p) => (
              <figure key={p.arquivo} className="break-inside-avoid bg-papel p-2 pb-3 text-tinta">
                <Foto arquivo={p.arquivo} alt={p.legenda} className="aspect-[3/4]" />
                <figcaption className="mt-2 px-1 text-sm leading-snug text-tinta-suave">{p.legenda}</figcaption>
              </figure>
            ))}
          </div>
        </Dobra>

        {/* 05 · Depoimentos */}
        <Dobra ordem={5} tom="papel" rotulo="Depoimentos">
          <Titulo className="max-w-[16ch]">Quem fez a festa com a gente conta</Titulo>
          <div className="mt-14 flex flex-col gap-16">
            {depoimentos.map((d, i) => (
              <article key={d.tipo} className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
                <Foto
                  arquivo={d.foto.arquivo}
                  alt={d.foto.alt}
                  className={`aspect-[4/3] ${i % 2 ? "md:order-2" : ""}`}
                />
                <div className="flex flex-col gap-4">
                  <p className="font-display text-xl font-bold uppercase tracking-wide text-vinho">{d.tipo}</p>
                  <Foto
                    arquivo={d.print.arquivo}
                    alt={d.print.alt}
                    inteira
                    className="mx-auto max-w-md border border-linha"
                  />
                </div>
              </article>
            ))}
          </div>
        </Dobra>

        {/* 06 · Quem somos */}
        <Dobra ordem={6} tom="vinho" rotulo="Quem somos">
          <div className="grid gap-12 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-16">
            <div>
              <Titulo>Gente que cuida da sua festa como se fosse nossa</Titulo>
              <div className="mt-10 flex max-w-[60ch] flex-col gap-5 text-lg">
                <p>
                  Somos o Ludson e a Joeline, à frente da DigaXis há 12 anos. Começamos em{" "}
                  <AConfirmar valor={config.anoDeInicio} rotulo="ano de início" /> como "Diga X na Cabine". Com o
                  tempo, as festas foram pedindo mais: vieram o espelho mágico, a plataforma 360, o totem e as
                  pelúcias, e o nome virou DigaXis Eventos.
                </p>
                <p>
                  O jeito de atender continua o mesmo. A Joeline acompanha você do primeiro áudio no WhatsApp até o dia
                  da festa. Depois de cada evento, pedimos o seu retorno e passamos para a equipe.
                </p>
              </div>
              <dl className="mt-12 grid gap-8 border-t-2 border-papel/40 pt-10 sm:grid-cols-2">
                <div className="flex flex-col gap-3">
                  <dt className="flex items-center gap-3 font-display text-2xl font-extrabold uppercase leading-none">
                    <UsersRound aria-hidden className="size-7 shrink-0" strokeWidth={2} />
                    Monitor do começo ao fim
                  </dt>
                  <dd>Alguém da equipe fica com os convidados a festa inteira, animando e ajudando nas poses.</dd>
                </div>
                <div className="flex flex-col gap-3">
                  <dt className="flex items-center gap-3 font-display text-2xl font-extrabold uppercase leading-none">
                    <Clock aria-hidden className="size-7 shrink-0" strokeWidth={2} />
                    No horário combinado
                  </dt>
                  <dd>Chegamos antes e montamos com calma.</dd>
                </div>
              </dl>
            </div>
            <Foto
              arquivo="equipe"
              alt="Equipe da DigaXis de preto, em frente a um painel de flores numa festa"
              className="aspect-[4/5] md:mt-4 md:self-start"
            />
          </div>
        </Dobra>

        {/* 07 · Chamada final: o ingresso de novo, para fechar. */}
        <Ingresso
          ordem={7}
          rotulo="Chamada final"
          picote={false}
          rotuloBotao="Quero garantir minha data"
          texto={
            <>
              <Titulo className="max-w-[13ch]">A data da sua festa já está marcada?</Titulo>
              <p className="max-w-[40ch] text-xl leading-snug text-tinta-suave">
                As datas mais procuradas fecham com meses de antecedência. Garanta a sua antes que outra família chegue
                primeiro.
              </p>
            </>
          }
        />
      </main>

      <footer className="bg-vinho-escuro px-5 pt-10 pb-28 text-papel sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm sm:flex-row sm:justify-between">
          <p className="font-display text-lg font-bold uppercase tracking-wide">{marca.nome}</p>
          <p className="text-vinho-claro">
            {marca.areaAtendida} · Atendimento no WhatsApp {marca.horarioAtendimento}
          </p>
        </div>
      </footer>

      <BotaoFlutuante />
    </>
  );
}
