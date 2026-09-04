import { whatsapp } from './wedding-data';

/** wa.me deep link — opens WhatsApp with a prefilled confirmation message. */
export function whatsappHref(extra = ''): string {
  const text = encodeURIComponent(whatsapp.message + extra);
  return `https://wa.me/${whatsapp.number}?text=${text}`;
}
