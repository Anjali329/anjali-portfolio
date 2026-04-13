import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 py-8 border-t border-slate-800 text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-slate-400 text-sm flex items-center justify-center gap-1">
          Designed & Built with <Heart size={14} className="text-red-500 fill-red-500 mx-1" /> by Anjali Kharade © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
