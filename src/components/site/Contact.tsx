import type { SectionView, SettingsView } from '@/lib/content';
import { WHATS } from '@/lib/whatsapp';
import { ContactForm } from './ContactForm';
import { Container, SectionHeading } from './Hud';
import { Social } from './Social';
import { WhatsappCta } from './WhatsappCta';

export function Contact({ section, settings, whatsText = WHATS.contato }: { section: SectionView; settings: SettingsView; whatsText?: string }) {
  return (
    <section id="contato" className="relative scroll-mt-16 bg-nevoa py-[90px] lg:py-[130px]">
      <Container className="flex flex-col items-center text-center">
        <SectionHeading label={section.label} line1={section.titleLine1} line2={section.titleLine2} intro={section.intro} align="center" />
        <WhatsappCta number={settings.whatsapp} text={whatsText} tone="escuro" className="mt-8 w-full max-w-[600px] sm:w-auto" />
        <p className="mt-10 text-[15px] text-fumaca">Prefere e-mail? Me escreve por aqui.</p>
        <ContactForm />
        <Social settings={settings} className="mt-10 flex flex-col items-center [&_ul]:justify-center" />
      </Container>
    </section>
  );
}
