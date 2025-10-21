import React from 'react';
import { Link } from 'react-router-dom';

const Shop = () => {

  return (
    <div className="min-h-screen scanlines pt-24">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-pixel text-retro-pink mb-4 animate-slide-up glitch" data-text="HOW TO BUY MY STUFF">
            HOW TO BUY MY STUFF
          </h1>
          <p className="text-xl text-retro-blue/80 font-retro mb-8 animate-fade-in">
            All sales happen through social media where I can show you the real items, 
            tell you the stories, and make the whole experience more personal and fun.
          </p>
        </div>

        {/* Social Media Sales Info */}
        <div className="text-center">
          <div className="glass-dark rounded-3xl p-8 border border-retro-green/30">
            <h3 className="text-3xl font-pixel text-retro-green mb-4 animate-glow">
              FOLLOW ME ON SOCIAL MEDIA
            </h3>
            <p className="text-retro-blue/90 font-retro mb-6 leading-relaxed">
              All sales happen through social media where I can show you the real items, 
              tell you the stories, and make the whole experience more personal and fun.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="glass rounded-2xl p-6 border border-blue-500/30">
                <div className="text-4xl mb-3">📱</div>
                <h4 className="text-lg font-pixel text-retro-blue mb-2">FACEBOOK MARKETPLACE</h4>
                <p className="text-sm text-retro-blue/80 font-retro mb-3">
                  Find my listings by searching "BuyMyStuff.com" or check my profile for the latest items.
                </p>
                <button 
                  onClick={() => window.open('https://www.facebook.com/marketplace/profile/100003226895711/', '_blank')}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg font-pixel text-xs hover:bg-blue-700 transition-colors"
                >
                  VISIT MARKETPLACE
                </button>
              </div>
              <div className="glass rounded-2xl p-6 border border-pink-500/30">
                <div className="text-4xl mb-3">📸</div>
                <h4 className="text-lg font-pixel text-retro-pink mb-2">INSTAGRAM PROFILE</h4>
                <p className="text-sm text-retro-blue/80 font-retro mb-3">
                  Follow @BuyMyStuffDotCom for more reels, behind-the-scenes content, and direct messaging.
                </p>
                <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-lg font-pixel text-xs hover:from-pink-600 hover:to-purple-700 transition-all">
                  FOLLOW INSTAGRAM
                </button>
              </div>
            </div>
            <div className="flex justify-center">
              <Link 
                to="/"
                className="bg-gradient-to-r from-retro-pink to-retro-purple text-white px-8 py-4 rounded-xl font-pixel hover:from-retro-purple hover:to-retro-blue transform hover:scale-110 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-pink/50 hover:border-retro-blue/50 inline-block"
              >
                BACK TO THE STORY 🏠
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
