import React from 'react';

const TermsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass-dark rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-retro-pink/30 animate-slide-up">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-pixel text-retro-pink mb-4 animate-glow">
            TERMS OF USE
          </h2>
          <p className="text-retro-blue/80 font-retro">
            The most honest terms you'll ever read (probably)
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="glass rounded-2xl p-6 border border-retro-green/30">
            <h3 className="text-2xl font-pixel text-retro-green mb-4 text-center">
              WELCOME TO BUYMYSTUFF.COM
            </h3>
            <p className="text-retro-blue/90 font-retro leading-relaxed text-center text-lg">
              Thanks for supporting my entrepreneurial journey and helping fund products and entertainment that will make a positive impact for everyday people and animals.
            </p>
          </div>

          {/* The Real Terms */}
          <div className="glass rounded-2xl p-6 border border-retro-yellow/30">
            <h3 className="text-2xl font-pixel text-retro-yellow mb-4">
              THE TERMS
            </h3>
            <div className="space-y-4 text-retro-blue/90 font-retro">
              <div>
                <h4 className="font-pixel text-retro-pink mb-2">1. WHAT YOU'RE BUYING</h4>
                <p>You're buying my actual belongings. No, really. This isn't some fancy e-commerce operation — it's literally me selling my stuff because I need money to survive and build something bigger.</p>
              </div>
              
              <div>
                <h4 className="font-pixel text-retro-pink mb-2">2. NO RETURNS (SORRY, NOT SORRY)</h4>
                <p>Look, I'm selling this stuff because I need the cash. Once it's sold, it's gone from my life forever. Consider it a permanent goodbye gift from my past self to your present self.</p>
              </div>
              
              <div>
                <h4 className="font-pixel text-retro-pink mb-2">3. ENJOY OWNING MY STUFF</h4>
                <p>Seriously, enjoy it! Every item has a story, and now that story includes you. You're not just buying random stuff — you're becoming part of the Timothy Graves liquidation saga.</p>
              </div>
              
              <div>
                <h4 className="font-pixel text-retro-pink mb-2">4. SUPPORTING A GOOD CAUSE</h4>
                <p>Your purchase helps fund my survival and my bigger mission: building products and entertainment that will help everyday people and animals. You're basically an early investor in my entrepreneurial journey.</p>
              </div>
              
              <div>
                <h4 className="font-pixel text-retro-pink mb-2">5. NO WARRANTIES (IT'S USED STUFF)</h4>
                <p>This is used stuff. It might be slightly broken, weird, or have mysterious stains. That's part of the charm. You're buying authenticity, not perfection.</p>
              </div>
              
              <div>
                <h4 className="font-pixel text-retro-pink mb-2">6. THANK YOU</h4>
                <p>Seriously, thank you. You're helping me turn my belongings into capital for something meaningful. Every purchase gets me closer to building products and content that will make the world better for everyday people and animals.</p>
              </div>
            </div>
          </div>

          {/* Fun Facts */}
          <div className="glass rounded-2xl p-6 border border-retro-purple/30">
            <h3 className="text-2xl font-pixel text-retro-purple mb-4 text-center">
              FUN FACTS ABOUT THIS TRANSACTION
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-retro-blue/90 font-retro text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-retro-green">✓</span>
                <span>You're supporting an entrepreneur in survival mode</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-retro-green">✓</span>
                <span>Your money funds future products for everyday people</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-retro-green">✓</span>
                <span>You're helping build a dog rescue charity</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-retro-green">✓</span>
                <span>You're part of the Timothy Graves origin story</span>
              </div>
            </div>
          </div>

          {/* Final Message */}
          <div className="glass rounded-2xl p-6 border border-retro-blue/30 text-center">
            <h3 className="text-2xl font-pixel text-retro-blue mb-4">
              FINAL THOUGHTS
            </h3>
            <p className="text-retro-blue/90 font-retro leading-relaxed mb-4">
              I'm selling my belongings to fund my entrepreneurial journey and build something meaningful. 
              Every purchase helps me get closer to creating products and entertainment that will make the world better 
              for everyday people and animals.
            </p>
            <p className="text-retro-green/90 font-retro text-lg">
              Thanks for being part of the journey! 🚀
            </p>
          </div>
        </div>

        {/* Close Button */}
        <div className="text-center mt-8">
          <button
            onClick={onClose}
            className="bg-gradient-to-r from-retro-pink to-retro-purple text-white px-8 py-4 rounded-xl font-pixel hover:from-retro-purple hover:to-retro-blue transform hover:scale-105 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-pink/50"
          >
            I UNDERSTAND, LET'S DO THIS!
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsModal;
