import { preload } from 'react-dom';
import type { SettingsView } from '@/lib/content';
import { semCidade } from '@/lib/privacidade';
import { WHATS } from '@/lib/whatsapp';
import { AutoVideo } from './AutoVideo';
import { WhatsappCta } from './WhatsappCta';

export function Hero({ settings }: { settings: SettingsView }) {
  const media = settings.heroMedia;
  // A capa do hero é a primeira coisa que aparece: o navegador já pede junto com o HTML
  if (media?.img) {
    preload(media.img.src, {
      as: 'image',
      fetchPriority: 'high',
      imageSrcSet: media.img.avif,
      imageSizes: '100vw',
      type: 'image/avif',
    });
  }
  // Admin > Abertura: a 1ª linha da "Frase da abertura" é o título; o resto é o texto de apoio.
  // Frase comprida não cabe no título: ela desce para o texto de apoio e o título padrão entra no lugar.
  const lines = settings.heroTagline.split('\n').map((t) => t.trim()).filter(Boolean);
  const title = lines[0] && lines[0].length <= 60 ? lines.shift() : undefined;
  const support = lines.join(' ');
  // Admin > "Localização": linha curta de prova. Nunca mostra cidade.
  const proof = semCidade(settings.heroLocation) || '240+ vídeos editados desde 2020. Atendo online, Brasil e exterior.';

  return (
    <section
      aria-label="Abertura"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-black text-white"
    >
      {/* 1. VÍDEO CINEMATOGRÁFICO DE FUNDO (PORSCHE / HERO MEDIA) */}
      {media ? (
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <AutoVideo
            media={media}
            priority={true}
            sizes="100vw"
            className="h-full w-full object-cover opacity-80 scale-100 transition-transform duration-1000"
          />
          {/* Gradação cinematográfica equilibrada: contraste preciso mantendo visibilidade ampla da cena */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(0,0,0,0.65)_100%)]" />
        </div>
      ) : (
        <div aria-hidden className="absolute inset-0 -z-10 bg-zinc-950" />
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-10 pt-32 sm:px-10 sm:pb-14 lg:px-12 lg:pb-16">
        <h1 className="max-w-[14ch] text-balance font-display text-[clamp(42px,11.4vw,100px)] font-bold leading-[1] tracking-[-0.035em]">
          {title || 'Vídeo com cara de cinema para quem vende.'}
        </h1>
        {support ? <p className="mt-5 max-w-[34ch] text-[17px] leading-[1.45] text-zinc-100 sm:text-[19px]">{support}</p> : null}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <WhatsappCta number={settings.whatsapp} text={WHATS.abertura} />
          <a
            href="#trabalhos"
            className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/50 px-7 font-display text-[16px] font-semibold text-white transition-colors hover:bg-white hover:text-black"
          >
            Ver os filmes
          </a>
        </div>
        <p className="mt-6 text-[14px] leading-[1.4] text-zinc-300">{proof}</p>
      </div>
    </section>
  );
}
