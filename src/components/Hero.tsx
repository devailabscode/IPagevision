import React, { useState, useEffect } from 'react';

interface HeroProps {
  superTitle: string;
  title: string;
}

const Hero: React.FC<HeroProps> = ({ superTitle, title }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative h-[calc(100vh-5rem)] flex items-end">
      <picture>
        <source media="(max-width: 640px)" srcSet="/img/hero-phone.webp" />
        <img src="/img/hero.webp" alt="" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover" />
      </picture>
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="relative container mx-auto px-6 md:px-12 pb-20 text-white w-full">
        <div className={`transition-all duration-1000 ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <p className="text-lg text-gray-200">{superTitle}</p>
          <h1 className="text-5xl md:text-7xl font-bold mt-2">{title}</h1>
        </div>
      </div>
    </div>
  );
};

export default Hero;
