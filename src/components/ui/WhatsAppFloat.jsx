import { BRAND } from '../../content/shared/brand';
import { useContent } from '../../shared/hooks/useContent';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 48 48" width="28" height="28" aria-hidden="true">
    <path fill="white" d="M24 4C13 4 4 13 4 24c0 3.6 1 7 2.7 9.9L4 44l10.4-2.7C17.2 43 20.5 44 24 44c11 0 20-9 20-20S35 4 24 4zm0 36c-3.1 0-6.1-.8-8.7-2.4l-.6-.4-6.2 1.6 1.7-6-.4-.6C8.8 29.9 8 27 8 24c0-8.8 7.2-16 16-16s16 7.2 16 16-7.2 16-16 16zm8.8-11.8c-.5-.2-2.8-1.4-3.2-1.5-.4-.2-.7-.2-1 .2-.3.4-1.2 1.5-1.4 1.8-.3.3-.5.3-1 .1-.5-.2-2-.7-3.8-2.4-1.4-1.3-2.3-2.8-2.6-3.3-.3-.5 0-.7.2-1 .2-.2.5-.5.7-.8.2-.3.3-.5.4-.8.1-.3 0-.6-.1-.8-.1-.2-1-2.4-1.4-3.3-.4-.9-.7-.7-1-.7h-.8c-.3 0-.8.1-1.2.6-.4.5-1.6 1.5-1.6 3.7s1.6 4.3 1.9 4.6c.2.3 3.2 4.9 7.8 6.8 1.1.5 1.9.7 2.6.9 1.1.3 2.1.3 2.9.2.9-.1 2.8-1.1 3.2-2.2.4-1.1.4-2 .3-2.2-.2-.2-.5-.3-1-.5z"/>
  </svg>
);

export default function WhatsAppFloat() {
  const { language } = useContent();
  const isES = language === 'es';
  const message = encodeURIComponent(isES ? 'Hola! Estoy interesado en obtener información sobre sus productos.' : 'Hello! I am interested in getting information about your products.');
  const whatsappUrl = `${BRAND.social?.whatsapp ?? 'https://wa.me/573105578887'}?text=${message}`;

  if (!BRAND.social?.whatsapp) return null;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}