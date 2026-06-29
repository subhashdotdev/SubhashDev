import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black py-8 border-t border-white/5 text-center">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs text-white/40 tracking-wider">
          Copyright &copy; {currentYear} Subhash Prajapat. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
