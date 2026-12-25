/**
 * Tudo o que ainda depende da DigaXis mora aqui.
 * Valor null = A CONFIRMAR: a página mostra o carimbo no lugar. Nada de número inventado.
 */
export const config = {
  /**
   * WhatsApp oficial da empresa: DDD + número, só dígitos (ex.: "43999999999").
   * ÚNICO lugar onde o número entra. Enquanto for null, os botões abrem o WhatsApp com a
   * mensagem pronta e a pessoa escolhe o contato.
   */
  whatsappNumero: "4399800956" as string | null,

  /** Números da dobra 02, só o número (a página põe o "+" e o "mil"). Ex.: 40. */
  numeros: {
    cidades: null as number | null,
    eventos: null as number | null,
    /** Em milhares: 50 vira "+50 mil". */
    milFotosImpressas: null as number | null,
  },

  /** Ano em que a DigaXis começou (dobra 06), ex.: "2014". */
  anoDeInicio: null as string | null,

  /** Descrições que a copy deixou em XX (dobra 03). */
  descricoes: {
    totem: "Tira a foto e imprime na hora, em pouco espaço. Ideal para evento de empresa." as string | null,
    storymaker: "Posta a festa nos seus stories em tempo real e entrega um vídeo editado para o Reels." as string | null,
  },

};

/**
 * Marcas da faixa de logos: arquivos enviados pelo cliente (Drive, pasta de logos, 18/12/2026),
 * em public/marcas. `escuro` = logo branca, vai num cartão escuro.
 */
export const marcas: { arquivo: string; nome: string; escuro?: boolean }[] = [
  { arquivo: "atlas-schindler", nome: "Atlas Schindler" },
  { arquivo: "natura", nome: "Natura" },
  { arquivo: "coco-bambu", nome: "Coco Bambu" },
  { arquivo: "mrv", nome: "MRV" },
  { arquivo: "sesc-pr", nome: "Sesc PR" },
  { arquivo: "pucpr", nome: "PUCPR" },
  { arquivo: "belagricola", nome: "Belagrícola" },
  { arquivo: "a-yoshii", nome: "A.Yoshii" },
  { arquivo: "catuai-shopping", nome: "Catuaí Shopping Londrina" },
  { arquivo: "colegio-marista", nome: "Colégio Marista Londrina" },
  { arquivo: "principia", nome: "Principia" },
  { arquivo: "de-sangosse", nome: "De Sangosse", escuro: true },
  { arquivo: "platform-science", nome: "Platform Science" },
  { arquivo: "vale-verde", nome: "Vale Verde Farmácias" },
  { arquivo: "conquista-formaturas", nome: "Conquista Formaturas" },
  { arquivo: "colegio-prime", nome: "Colégio Prime Londrina" },
  { arquivo: "santa-marta", nome: "Colégio Santa Marta Ibiporã" },
  { arquivo: "pado", nome: "Pado" },
  { arquivo: "linea-brasil", nome: "Linea Brasil" },
  { arquivo: "redevet", nome: "RedeVet Distribuidora" },
  { arquivo: "dialli", nome: "Dialli Distribuidora" },
  { arquivo: "zenz-western", nome: "Zenz Western" },
  { arquivo: "hamers", nome: "Hamer's" },
  { arquivo: "mells-boutique", nome: "Mell's Boutique" },
  { arquivo: "dacho", nome: "Dachô Restaurante Japonês" },
];

/** Caminho de um arquivo de public/, respeitando a base da publicação (prévia em /lp-digaxis/). */
export const midia = (caminho: string) => `${import.meta.env.BASE_URL}${caminho}`;

/** Dados da marca que aparecem em mais de um lugar (fonte: dossiê do cliente, 03/12/2026). */
export const marca = {
  nome: "DigaXis Eventos",
  areaAtendida: "Londrina e até 100 km",
  horarioAtendimento: "das 9h às 19h",
};

export const MENSAGEM_WHATSAPP = "Oi! Vim pelo site e quero ver se minha data está livre.";

/**
 * Link do WhatsApp com a mensagem pronta. Acrescenta, quando houver, a data da festa (aaaa-mm-dd)
 * e a ativação que a pessoa escolheu na dobra 03.
 */
export function linkWhatsApp({ data = "", ativacao = "" }: { data?: string; ativacao?: string } = {}) {
  let texto = MENSAGEM_WHATSAPP;
  if (data) {
    const [ano, mes, dia] = data.split("-");
    texto += ` A data é ${dia}/${mes}/${ano}.`;
  }
  if (ativacao) texto += ` Tenho interesse em: ${ativacao}.`;
  const t = encodeURIComponent(texto);
  return config.whatsappNumero ? `https://wa.me/55${config.whatsappNumero}?text=${t}` : `https://wa.me/?text=${t}`;
}
