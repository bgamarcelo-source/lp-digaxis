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
  whatsappNumero: null as string | null,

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
    totem: null as string | null,
    storymaker: null as string | null,
  },

  /**
   * Marcas corporativas da faixa de logos (lista no dossiê do cliente). Ficam como espaço reservado,
   * sem nome, até o cliente autorizar e mandar os arquivos.
   */
  quantidadeDeMarcas: 6,
};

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
