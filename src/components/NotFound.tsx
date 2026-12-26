import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => (
  <div className="container mx-auto px-6 md:px-12 py-24 min-h-[70vh] text-white">
    <h1 className="text-3xl md:text-4xl font-bold mb-6">Page not found</h1>
    <p className="text-lg text-gray-300 mb-8">This address doesn't match any page on our site.</p>
    <Link to="/" className="inline-block bg-white text-black px-8 py-3 font-semibold hover:bg-gray-200 transition-colors">
      Go to the home page
    </Link>
  </div>
);

export default NotFound;
