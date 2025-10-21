import React from 'react';
import { Link } from 'react-router-dom';
import MiniMap from '../components/MiniMap';

const Home = () => {
  return (
    <div className="min-h-screen scanlines">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-pixel text-retro-pink mb-6 animate-slide-up glitch" data-text="BuyMyStuff.com">
            BuyMyStuff.com
          </h1>
          
          <p className="text-3xl md:text-4xl text-retro-blue font-retro font-bold mb-8 animate-fade-in">
            FLIPPING ITEMS TO FUND THE DREAM
          </p>
          
          <div className="glass rounded-3xl p-8 mb-12 animate-slide-up border border-retro-pink/30 backdrop-blur-xl">
            <p className="text-xl text-retro-yellow/90 leading-relaxed font-retro">
              Welcome to my empire's garage sale. I'm turning every random item I own into capital for something bigger. 
              Every purchase isn't just buying my stuff — you're investing in the early rounds of my entrepreneurial journey.
            </p>
          </div>

        </div>
      </section>

      {/* Who Am I Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="glass-dark rounded-3xl p-8 border border-retro-blue/30">
              <h2 className="text-4xl font-pixel text-retro-blue mb-6 animate-glow">
                WHO AM I?
              </h2>
              <p className="text-lg text-retro-yellow/90 font-retro leading-relaxed mb-4">
                I'm an entrepreneur in the making, starting with what I've got: a collection of random stuff and a vision for something bigger. 
                Think of me as the garage sale version of a startup founder — same hustle, different inventory.
              </p>
              <p className="text-lg text-retro-blue/80 font-retro leading-relaxed mb-4">
                Every successful entrepreneur started somewhere. Jeff Bezos sold books from his garage. 
                I'm selling my weird belongings from my living room. The math checks out.
              </p>
              <p className="text-lg text-retro-green/80 font-retro leading-relaxed">
                This isn't just decluttering — it's asset liquidation for empire building.
              </p>
            </div>
            <div className="text-center relative">
              <div className="glass rounded-2xl p-8 border border-retro-purple/30">
                <div className="text-8xl mb-4 animate-pixel-bounce">🚀</div>
                <p className="text-retro-green font-pixel text-lg">FOUNDER</p>
                <p className="text-retro-blue/80 font-retro">Empire Builder in Training</p>
              </div>
              
              {/* Comic Book STUFF Button - positioned above founder spot */}
              <div className="absolute -top-4 -right-4 z-10">
                <Link 
                  to="/shop"
                  className="inline-block relative group cursor-pointer"
                >
                  <div className="relative">
                    {/* Main comic book bubble - much smaller */}
                    <div className="bg-gradient-to-br from-retro-yellow via-retro-orange to-retro-red text-retro-darkest font-pixel font-black text-xl px-3 py-2 rounded-full border-2 border-retro-darkest transform rotate-12 group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 animate-pulse shadow-lg">
                      STUFF!
                    </div>
                    
                    {/* Comic book explosion lines - smaller */}
                    <div className="absolute -top-1 -right-1 w-0 h-0 border-l-[8px] border-r-[8px] border-b-[12px] border-l-transparent border-r-transparent border-b-retro-yellow transform rotate-45 animate-pulse"></div>
                    <div className="absolute -bottom-1 -left-1 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[10px] border-l-transparent border-r-transparent border-t-retro-orange transform -rotate-45 animate-pulse"></div>
                    
                    {/* Sparkle effects - smaller */}
                    <div className="absolute top-0 right-0 text-xs text-retro-yellow animate-bounce" style={{ animationDelay: '0.2s' }}>✨</div>
                    <div className="absolute bottom-0 left-0 text-xs text-retro-orange animate-bounce" style={{ animationDelay: '0.4s' }}>⭐</div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Is This Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-pixel text-retro-green mb-6 animate-fade-in">
              WHAT IS THIS MADNESS?
            </h2>
            <p className="text-xl text-retro-blue/80 font-retro max-w-4xl mx-auto">
              This is my pre-seed funding round, disguised as a garage sale. Every purchase is an investment in my next venture, 
              my next idea, my next step toward building something that matters. You're not just buying my stuff — you're buying into my hustle.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-dark rounded-2xl p-6 border border-retro-pink/30 text-center">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="text-xl font-pixel text-retro-pink mb-3">ASSET LIQUIDATION</h3>
              <p className="text-retro-blue/80 font-retro text-sm">
                Every item is a liquidated asset from my personal collection. No dropshipping, no fake reviews — just honest valuations of my entrepreneurial starting capital.
              </p>
            </div>
            
            <div className="glass-dark rounded-2xl p-6 border border-retro-yellow/30 text-center">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-pixel text-retro-yellow mb-3">TRANSPARENT VALUATION</h3>
              <p className="text-retro-blue/80 font-retro text-sm">
                Full disclosure on every item's condition and history. That guitar? Missing a string. That book? Unread. Complete transparency in my business model.
              </p>
            </div>
            
            <div className="glass-dark rounded-2xl p-6 border border-retro-green/30 text-center">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-pixel text-retro-green mb-3">SEED FUNDING</h3>
              <p className="text-retro-blue/80 font-retro text-sm">
                Every purchase funds my next venture, investment, or business opportunity. You're not just buying stuff — you're investing in my entrepreneurial journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why This Matters Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-pixel text-retro-purple mb-6 animate-fade-in">
              WHY SUPPORT MY MISSION?
            </h2>
            <p className="text-xl text-retro-blue/80 font-retro max-w-4xl mx-auto">
              Because every empire starts with a single sale. Every billionaire started with a side hustle. 
              You're not just buying my stuff — you're funding the early stage of something bigger.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="glass-dark rounded-3xl p-8 border border-retro-purple/30">
              <h3 className="text-3xl font-pixel text-retro-purple mb-6">
                THE HUSTLE IS REAL
              </h3>
              <p className="text-lg text-retro-yellow/90 font-retro leading-relaxed mb-4">
                I'm building something here. Every item sold is capital reinvested into bigger ideas, better ventures, 
                and the foundation of what comes next. This isn't just decluttering — it's strategic asset management.
              </p>
              <p className="text-lg text-retro-blue/80 font-retro leading-relaxed mb-4">
                Think of this as my Series A funding round, but instead of pitching to VCs, I'm pitching to you. 
                Every purchase is a vote of confidence in my vision and a small investment in my potential.
              </p>
              <p className="text-lg text-retro-green/80 font-retro leading-relaxed">
                When I make it big (and I will), you can say you were there from the beginning — buying my random stuff to fund my dreams.
              </p>
            </div>
            
            <div className="text-center">
              <div className="glass rounded-2xl p-8 border border-retro-green/30 mb-6">
                <div className="text-6xl mb-4 animate-glow">💡</div>
                <p className="text-retro-blue font-retro text-lg">
                  "Every item is liquidated capital.<br/>
                  Every purchase is seed funding.<br/>
                  Every sale builds the empire."
                </p>
              </div>
              
              <div className="glass-dark rounded-2xl p-6 border border-retro-pink/30">
                <p className="text-retro-pink font-pixel text-sm mb-2">THE VISION</p>
                <p className="text-retro-blue/80 font-retro">
                  From garage sale to empire — one strategic liquidation at a time
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* How to Buy Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-pixel text-retro-yellow mb-4 animate-fade-in">
              HOW TO BUY MY STUFF
            </h2>
            <p className="text-xl text-retro-blue/80 font-retro">
              All sales happen through social media where I can show you the real items and tell you the stories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="glass-dark rounded-2xl p-8 border border-blue-500/30 text-center">
              <div className="text-6xl mb-4">📱</div>
              <h3 className="text-2xl font-pixel text-retro-blue mb-3">FACEBOOK MARKETPLACE</h3>
              <p className="text-retro-blue/80 font-retro mb-4 leading-relaxed">
                Visit my Facebook Marketplace profile to see all available items and message me directly.
              </p>
              <button 
                onClick={() => window.open('https://www.facebook.com/marketplace/profile/100003226895711/', '_blank')}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl font-pixel text-sm hover:bg-blue-700 transition-colors"
              >
                VISIT MARKETPLACE
              </button>
            </div>
            
            <div className="glass-dark rounded-2xl p-8 border border-pink-500/30 text-center">
              <div className="text-6xl mb-4">📸</div>
              <h3 className="text-2xl font-pixel text-retro-pink mb-3">INSTAGRAM PROFILE</h3>
              <p className="text-retro-blue/80 font-retro mb-4 leading-relaxed">
                Follow @BuyMyStuffDotCom for reels, behind-the-scenes content, and direct messaging.
              </p>
              <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-xl font-pixel text-sm hover:from-pink-600 hover:to-purple-700 transition-all">
                FOLLOW INSTAGRAM
              </button>
            </div>
          </div>

          <div className="text-center">
            <Link 
              to="/shop"
              className="inline-block glass-dark text-retro-yellow px-8 py-4 rounded-xl font-pixel hover:bg-retro-darkest hover:text-retro-pink transform hover:scale-105 hover:animate-glow transition-all duration-300 border border-retro-yellow/50 hover:border-retro-pink/50"
            >
              LEARN MORE ABOUT BUYING
            </Link>
          </div>
        </div>
      </section>

      {/* Journey Mini-Map Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-pixel text-retro-purple mb-6 animate-fade-in">
              THE REAL JOURNEY
            </h2>
            <p className="text-xl text-retro-blue/80 font-retro max-w-4xl mx-auto mb-8">
              From selling random stuff to building a dog rescue charity. Every purchase helps me survive while working toward something meaningful.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <MiniMap />
            </div>

            <div className="space-y-6">
              <div className="glass-dark rounded-3xl p-6 border border-retro-pink/30 text-center">
                <h3 className="text-2xl font-pixel text-retro-pink mb-4">
                  HOW TO BUY
                </h3>
                <p className="text-retro-blue/80 font-retro mb-6 leading-relaxed text-sm">
                  Learn how to buy my stuff through Facebook Marketplace and Instagram. All sales happen on social media!
                </p>
                <Link 
                  to="/shop"
                  className="inline-block bg-gradient-to-r from-retro-pink to-retro-purple text-white px-6 py-3 rounded-xl font-pixel hover:from-retro-purple hover:to-retro-blue transform hover:scale-105 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-pink/50 text-sm"
                >
                  HOW TO BUY
                </Link>
              </div>

              <div className="glass-dark rounded-3xl p-6 border border-retro-green/30 text-center">
                <div className="text-4xl mb-3 animate-bounce-slow">🚀</div>
                <h3 className="text-2xl font-pixel text-retro-green mb-4">
                  HELP TIM SURVIVE! 😅
                </h3>
                <p className="text-retro-blue/80 font-retro mb-4 leading-relaxed text-sm">
                  I'm literally selling my stuff to fund my entrepreneurial dreams. 
                  Help me build products and entertainment that will actually help people and animals!
                </p>
                <p className="text-retro-yellow/90 font-retro mb-6 leading-relaxed text-xs">
                  "From selling random junk to building an empire — you're witnessing history!" 📸
                </p>
                <div className="space-y-3">
                  <button className="w-full bg-gradient-to-r from-retro-green to-retro-blue text-retro-darkest px-4 py-3 rounded-xl font-pixel hover:from-retro-blue hover:to-retro-purple transform hover:scale-105 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-green/50 text-sm">
                    📱 SHARE MY STORY
                  </button>
                  <button className="w-full bg-gradient-to-r from-retro-pink to-retro-purple text-white px-4 py-3 rounded-xl font-pixel hover:from-retro-purple hover:to-retro-blue transform hover:scale-105 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-pink/50 text-sm">
                    💸 OPTIONAL DONATION
                  </button>
                </div>
                <p className="text-retro-blue/60 font-retro text-xs mt-3">
                  Every share and donation gets me closer to saving dogs and building cool stuff! 🐕✨
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
