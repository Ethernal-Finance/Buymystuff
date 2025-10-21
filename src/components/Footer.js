import React, { useState } from 'react';
import TermsModal from './TermsModal';
import SupportModal from './SupportModal';

const Footer = () => {
  const [showTerms, setShowTerms] = useState(false);
  const [showSupport, setShowSupport] = useState(false);

  return (
    <>
      <footer className="glass-dark border-t border-retro-pink/30 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-pixel text-retro-pink mb-4 animate-glow">BuyMyStuff.com</h3>
            <p className="text-retro-blue/80 mb-4 font-retro">
              The world's most honest store. Selling my actual belongings to fund my weird adventures.
            </p>
          </div>

          {/* Links Section */}
          <div className="text-center">
            <h4 className="text-lg font-pixel text-retro-yellow mb-4">QUICK LINKS</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => setShowTerms(true)}
                  className="text-retro-blue/80 hover:text-retro-yellow transition-colors duration-300 font-retro hover:animate-glow"
                >
                  TERMS OF USE
                </button>
              </li>
              <li>
                <button className="text-retro-blue/80 hover:text-retro-yellow transition-colors duration-300 font-retro hover:animate-glow">
                  CONTACT ME
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setShowSupport(true)}
                  className="text-retro-blue/80 hover:text-retro-yellow transition-colors duration-300 font-retro hover:animate-glow"
                >
                  SUPPORT MY JOURNEY
                </button>
              </li>
            </ul>
          </div>

          {/* Social Section */}
          <div className="text-center md:text-right">
            <h4 className="text-lg font-pixel text-retro-green mb-4">FOLLOW MY CHAOS</h4>
            <div className="flex justify-center md:justify-end space-x-4">
              <button 
                className="text-retro-blue/80 hover:text-retro-pink transition-all duration-300 text-2xl hover:animate-pixel-bounce hover:scale-125"
                aria-label="Twitter"
              >
                🐦
              </button>
              <button 
                className="text-retro-blue/80 hover:text-retro-purple transition-all duration-300 text-2xl hover:animate-pixel-bounce hover:scale-125"
                aria-label="Instagram"
              >
                📸
              </button>
              <button 
                className="text-retro-blue/80 hover:text-retro-red transition-all duration-300 text-2xl hover:animate-pixel-bounce hover:scale-125"
                aria-label="YouTube"
              >
                📺
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-retro-pink/30 mt-8 pt-8 text-center">
          <p className="text-retro-blue/60 font-retro">
            © 2025 BuyMyStuff.com - Comedy wrapped in capitalism since yesterday.
          </p>
        </div>
      </div>
    </footer>
    
    <TermsModal isOpen={showTerms} onClose={() => setShowTerms(false)} />
    <SupportModal isOpen={showSupport} onClose={() => setShowSupport(false)} />
    </>
  );
};

export default Footer;
