// The site has no mail service of its own, so forms hand the finished message to the visitor's email app or WhatsApp.
export const CONTACT_EMAIL = 'bd@ipagevision.com';
export const WHATSAPP_CONTACT = 'Preetham (Director)';
export const WHATSAPP_NUMBER = '+65 9090 3217';
export const OFFICE_PHONE = '+91 83328 75134';

export const telUrl = (number: string) => `tel:${number.replace(/\s/g, '')}`;

export const mailtoUrl = (subject: string, body: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;

export const whatsappUrl = (text: string) => `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
