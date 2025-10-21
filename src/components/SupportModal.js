import React from 'react';

const SupportModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass-dark rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-retro-green/30 animate-slide-up">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-pixel text-retro-green mb-4 animate-glow">
            SUPPORT THE JOURNEY
          </h2>
          <p className="text-retro-blue/80 font-retro">
            Version 1.0 - The Beginning of Something Amazing
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* Version 1 Info */}
          <div className="glass rounded-2xl p-6 border border-retro-blue/30 text-center">
            <div className="text-6xl mb-4 animate-pulse">🚀</div>
            <h3 className="text-2xl font-pixel text-retro-blue mb-4">
              WELCOME TO VERSION 1.0!
            </h3>
            <p className="text-retro-blue/90 font-retro leading-relaxed mb-4">
              This is just the beginning! You're witnessing the very first version of my entrepreneurial journey. 
              Every dollar you contribute helps me build toward products and entertainment that will make the world 
              better for everyday people and animals.
            </p>
            <p className="text-retro-green/90 font-retro text-lg">
              "From selling my stuff to building an empire — you're part of the origin story!"
            </p>
          </div>

          {/* What Your Support Does */}
          <div className="glass rounded-2xl p-6 border border-retro-purple/30">
            <h3 className="text-2xl font-pixel text-retro-purple mb-4 text-center">
              WHAT YOUR SUPPORT BUILDS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-retro-blue/90 font-retro">
              <div className="flex items-start space-x-3">
                <span className="text-retro-green text-xl">🛠️</span>
                <div>
                  <h4 className="font-pixel text-retro-pink mb-1">PRODUCTS THAT MATTER</h4>
                  <p className="text-sm">Funding research and development of products that solve real problems for everyday people.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-retro-blue text-xl">🎬</span>
                <div>
                  <h4 className="font-pixel text-retro-pink mb-1">ENTERTAINMENT WITH PURPOSE</h4>
                  <p className="text-sm">Creating content that inspires, educates, and brings people together around meaningful causes.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-retro-yellow text-xl">🐕</span>
                <div>
                  <h4 className="font-pixel text-retro-pink mb-1">DOG RESCUE CHARITY</h4>
                  <p className="text-sm">Building toward a charity that helps abandoned and abused dogs find loving homes.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-retro-pink text-xl">🌟</span>
                <div>
                  <h4 className="font-pixel text-retro-pink mb-1">MASSIVE IMPACT</h4>
                  <p className="text-sm">Creating a platform that helps others turn their own belongings into capital for their dreams.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Support Options */}
          <div className="glass rounded-2xl p-6 border border-retro-yellow/30">
            <h3 className="text-2xl font-pixel text-retro-yellow mb-4 text-center">
              HOW TO SUPPORT THE MISSION
            </h3>
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-retro-blue/90 font-retro mb-4">
                  Every contribution, no matter how small, helps me get one step closer to building something meaningful. 
                  You're not just supporting me — you're investing in a future where everyday people and animals thrive.
                </p>
              </div>
              
              {/* Cash App Placeholder */}
              <div className="glass rounded-xl p-4 border border-retro-green/30 text-center">
                <h4 className="text-lg font-pixel text-retro-green mb-2">💳 CASH APP</h4>
                <p className="text-retro-blue/80 font-retro text-sm mb-3">
                  Direct support for the mission (Cash App link coming soon!)
                </p>
                <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-pixel text-sm hover:bg-green-700 transition-colors opacity-50 cursor-not-allowed">
                  LINK COMING SOON
                </button>
              </div>

              <div className="text-center">
                <p className="text-retro-blue/80 font-retro text-sm">
                  Or support by buying my stuff on Facebook Marketplace and Instagram! Every purchase funds the mission.
                </p>
              </div>
            </div>
          </div>

          {/* Inspirational Message */}
          <div className="glass rounded-2xl p-6 border border-retro-pink/30 text-center">
            <h3 className="text-2xl font-pixel text-retro-pink mb-4">
              THE VISION
            </h3>
            <p className="text-retro-blue/90 font-retro leading-relaxed mb-4">
              I'm not just selling my belongings — I'm building the foundation of something that will change lives. 
              Every item sold, every dollar contributed, every supporter who believes in the mission gets me closer 
              to creating products and entertainment that will make the world better for everyday people and animals.
            </p>
            <p className="text-retro-green/90 font-retro text-lg">
              "You're not just supporting a dream — you're helping build a legacy." 🌟
            </p>
          </div>
        </div>

        {/* Close Button */}
        <div className="text-center mt-8">
          <button
            onClick={onClose}
            className="bg-gradient-to-r from-retro-green to-retro-blue text-retro-darkest px-8 py-4 rounded-xl font-pixel hover:from-retro-blue hover:to-retro-purple transform hover:scale-105 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-green/50"
          >
            I'M IN! LET'S BUILD THIS TOGETHER! 🚀
          </button>
        </div>
      </div>
    </div>
  );
};

export default SupportModal;
