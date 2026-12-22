/**
 * Link do WhatsApp já com a primeira mensagem escrita.
 * Cada lugar do site manda uma frase diferente: lendo a mensagem, dá para saber de onde a pessoa veio.
 */
export function whatsappLink(raw: string, text?: string): string {
  const digits = raw.replace(/\D/g, '');
  const base = `https://wa.me/${digits.startsWith('55') ? digits : `55${digits}`}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const WHATS = {
  abertura: 'Oi, Barbarotti! Vi o seu site e quero um filme para ',
  menu: 'Oi, Barbarotti! Estou no seu site e quero falar sobre um vídeo para ',
  trabalhos: 'Oi, Barbarotti! Vi os seus filmes e quero algo nessa linha para ',
  contato: 'Oi, Barbarotti! Quero um vídeo para ',
  filme: (titulo: string) => `Oi, Barbarotti! Vi o filme "${titulo}" no seu site e quero algo nessa linha para `,
};
