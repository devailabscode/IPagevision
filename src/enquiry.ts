// The site has no mail service of its own, so forms hand the finished message to the visitor's email app or WhatsApp.
export const CONTACT_EMAIL = 'bd@ipagevision.com';
const CONTACT_WHATSAPP = '6590903217';

export const mailtoUrl = (subject: string, body: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;

export const whatsappUrl = (text: string) => `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(text)}`;
