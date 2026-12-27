import React from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { whatsappUrl } from '../enquiry';

const WhatsAppButton: React.FC = () => {
  return (
    <a
      href={whatsappUrl('Hi')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:scale-110 hover:bg-[#20bd5a] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
    >
      <FaWhatsapp size={30} />
    </a>
  );
};

export default WhatsAppButton;
