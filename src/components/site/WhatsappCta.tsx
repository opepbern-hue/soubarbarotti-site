import { whatsappLink } from '@/lib/whatsapp';
import { WhatsappIcon } from './icons';

/** Botão de WhatsApp. Sem número cadastrado, leva para o formulário em vez de sumir. */
export function WhatsappCta({
  number,
  text,
  label = 'Chamar no WhatsApp',
  tone = 'claro',
  className = '',
}: {
  number: string;
  text: string;
  label?: string;
  tone?: 'claro' | 'escuro';
  className?: string;
}) {
  const color = tone === 'claro' ? 'bg-white text-black hover:bg-zinc-200' : 'bg-bordo text-white hover:bg-bordo-claro';
  const cls = `inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-7 font-display text-[16px] font-semibold transition-colors ${color} ${className}`;
  if (!number) {
    return (
      <a href="/#contato" className={cls}>
        Falar comigo
      </a>
    );
  }
  return (
    <a href={whatsappLink(number, text)} target="_blank" rel="noopener" className={cls}>
      <WhatsappIcon className="size-5" />
      {label}
    </a>
  );
}
