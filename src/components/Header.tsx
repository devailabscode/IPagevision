import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { MAIN_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Determine visibility based on scroll direction
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        // Scrolling down
        setIsVisible(false);
      } else {
        // Scrolling up
        setIsVisible(true);
      }

      setIsScrolled(currentScrollY > 10);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);

  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isVisible || isMenuOpen ? 'translate-y-0' : '-translate-y-full'
        } ${isScrolled ? 'bg-white shadow-md' : 'bg-white'
        }`}
    >
      <div className="container mx-auto px-6 md:px-12 py-2 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3">
          <img
            src="/images/IPage Vision.png"
            alt="IPage Vision Logo"
            className="h-16 w-auto"
          />
        </Link>

        <button
          type="button"
          className="lg:hidden p-2 -mr-2 text-black"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

        <nav aria-label="Main" className="hidden lg:flex gap-6 xl:gap-8 text-base xl:text-lg font-semibold text-black">
          {MAIN_LINKS.map((l) => (
            <Link key={l.href} to={l.href} className="hover:text-orange-600 transition-colors whitespace-nowrap">{l.name}</Link>
          ))}
        </nav>
      </div>

      {isMenuOpen && (
        <nav id="mobile-menu" aria-label="Main" className="lg:hidden bg-white shadow-md text-black flex flex-col items-center py-2 text-lg font-semibold">
          {MAIN_LINKS.map((l) => (
            <Link key={l.href} to={l.href} className="w-full text-center py-3" onClick={() => setIsMenuOpen(false)}>{l.name}</Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;