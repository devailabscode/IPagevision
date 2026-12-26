import React from 'react';
import { FaInstagram, FaFacebook, FaXTwitter, FaLinkedin, FaYoutube } from 'react-icons/fa6';

const LINKS = [
  { name: 'Instagram', href: 'https://www.instagram.com/ipagevision', Icon: FaInstagram },
  { name: 'Facebook', href: 'https://facebook.com/ipagevision', Icon: FaFacebook },
  { name: 'X', href: 'https://x.com/ipagevision', Icon: FaXTwitter },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/ipagevision/', Icon: FaLinkedin },
  { name: 'YouTube', href: 'https://www.youtube.com/@IPageVision', Icon: FaYoutube },
];

const SocialLinks: React.FC<{ size: number; className?: string }> = ({ size, className = '' }) => (
  <div className={`flex space-x-4 ${className}`}>
    {LINKS.map(({ name, href, Icon }) => (
      <a
        key={name}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`IPage Vision on ${name}`}
        className="text-gray-400 hover:text-white transition-colors"
      >
        <Icon size={size} />
      </a>
    ))}
  </div>
);

export default SocialLinks;
