import React from 'react';
import { Link } from 'react-router-dom';
import { MAIN_LINKS } from '../constants';
import SocialLinks from './SocialLinks';

const Footer: React.FC = () => (
  <footer className="bg-[#121212] text-gray-400 py-16 px-6 md:px-12 overflow-hidden">
    <div className="container mx-auto">
      <div className="pb-16 border-b border-gray-800 space-y-4 md:w-1/2">
        <p className="text-white text-lg font-semibold">IPage Vision</p>
        <p className="text-sm">
          IPage Vision is an elite architectural visualization studio based in Singapore, specializing in photorealistic 3D renderings and immersive digital experiences. We collaborate with architects, designers, and developers to bring visions to life.
        </p>
      </div>

      <ul className="my-8">
        {MAIN_LINKS.map((l) => (
          <li key={l.href} className="mb-2"><Link to={l.href} className="hover:text-white">{l.name}</Link></li>
        ))}
      </ul>

      <div className="pt-8 mt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm">&copy; {new Date().getFullYear()} IPage Vision Visual Solutions Inc. All rights reserved.</p>
        <div className="flex space-x-6 text-sm">
          <Link to="/terms-and-conditions" className="hover:text-white">Terms & Conditions</Link>
          <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
        </div>
        <SocialLinks size={20} />
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm hover:text-white mt-4 md:mt-0">Back To Top &uarr;</button>
      </div>
    </div>
  </footer>
);

export default Footer;
