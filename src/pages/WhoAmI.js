import React from 'react';
import { Link } from 'react-router-dom';

const WhoAmI = () => {
  return (
    <div className="min-h-screen scanlines pt-24">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-8xl font-pixel text-retro-pink mb-6 animate-slide-up glitch" data-text="WHY ME? WHY MY STUFF?">
            WHY ME? WHY MY STUFF?
          </h1>
          <p className="text-2xl text-retro-blue/80 font-retro mb-8 animate-fade-in">
            Here's why you should care about my stuff and support my mission
          </p>
        </div>

        {/* Main Introduction */}
        <div className="text-center mb-16">
          <div className="glass-dark rounded-3xl p-12 border border-retro-purple/30 mb-12">
            <div className="text-8xl mb-6 animate-pulse">🤔</div>
            <h2 className="text-4xl font-pixel text-retro-yellow mb-6 animate-glow">
              WHY SHOULD YOU CARE?
            </h2>
            <p className="text-xl text-retro-blue/90 font-retro leading-relaxed max-w-4xl mx-auto">
              Because I'm not just selling random junk — I'm building something meaningful. 
              Every item you buy from me directly funds products and entertainment that will make the world better for everyday people and animals.
            </p>
          </div>
        </div>

        {/* Vision Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Vision */}
          <div className="glass-dark rounded-3xl p-10 border border-retro-blue/30">
            <div className="text-6xl mb-6 text-center animate-bounce-slow">🛠️</div>
            <h3 className="text-3xl font-pixel text-retro-blue mb-6 text-center">
              PRODUCTS THAT MATTER
            </h3>
            <p className="text-retro-blue/90 font-retro leading-relaxed mb-6">
              I'm building toward creating products that everyday people actually need and want. 
              Not just another gadget or app — real solutions that solve real problems for real people.
            </p>
            <p className="text-retro-blue/90 font-retro leading-relaxed">
              Every item I sell now is funding the research, development, and creation of products 
              that will make life better, easier, and more enjoyable for millions of people.
            </p>
          </div>

          {/* Entertainment Vision */}
          <div className="glass-dark rounded-3xl p-10 border border-retro-pink/30">
            <div className="text-6xl mb-6 text-center animate-bounce-slow">🎬</div>
            <h3 className="text-3xl font-pixel text-retro-pink mb-6 text-center">
              ENTERTAINMENT WITH PURPOSE
            </h3>
            <p className="text-retro-blue/90 font-retro leading-relaxed mb-6">
              I'm also building toward creating entertainment that doesn't just distract — 
              it inspires, educates, and brings people together around meaningful causes.
            </p>
            <p className="text-retro-blue/90 font-retro leading-relaxed">
              Think content that makes you laugh, think, and want to make the world better. 
              Entertainment that actually matters and creates positive impact.
            </p>
          </div>
        </div>

        {/* Impact Vision */}
        <div className="glass-dark rounded-3xl p-12 border border-retro-green/30 text-center mb-16">
          <div className="text-8xl mb-6 animate-pulse">🌟</div>
          <h3 className="text-4xl font-pixel text-retro-green mb-6 animate-glow">
            MASSIVE IMPACT FOR EVERYDAY PEOPLE & ANIMALS
          </h3>
          <p className="text-xl text-retro-blue/90 font-retro leading-relaxed mb-8 max-w-5xl mx-auto">
            My end goal isn't just to build a successful business — it's to create massive, positive impact 
            for everyday people and animals. I want to build things that help people live better lives, 
            solve real problems, and create a world where both humans and animals thrive.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="glass rounded-2xl p-6 border border-retro-blue/30">
              <div className="text-4xl mb-3">👥</div>
              <h4 className="text-lg font-pixel text-retro-blue mb-2">FOR EVERYDAY PEOPLE</h4>
              <p className="text-sm text-retro-blue/80 font-retro">
                Products and content that solve real problems, make life easier, and bring joy to millions of regular people.
              </p>
            </div>
            <div className="glass rounded-2xl p-6 border border-retro-pink/30">
              <div className="text-4xl mb-3">🐕</div>
              <h4 className="text-lg font-pixel text-retro-pink mb-2">FOR ANIMALS</h4>
              <p className="text-sm text-retro-blue/80 font-retro">
                Building toward a dog rescue charity and creating platforms that help animals find loving homes and better lives.
              </p>
            </div>
          </div>
        </div>

        {/* Current Journey */}
        <div className="glass-dark rounded-3xl p-10 border border-retro-yellow/30 mb-16">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4 animate-pixel-bounce">🚀</div>
            <h3 className="text-3xl font-pixel text-retro-yellow mb-4">
              THIS IS JUST THE START
            </h3>
          </div>
          <p className="text-retro-blue/90 font-retro leading-relaxed mb-6 text-center max-w-4xl mx-auto">
            Right now, I'm in the bootstrap phase. I'm selling my personal belongings to fund the early stages 
            of building products and entertainment that will have massive impact. Every item you buy from me 
            isn't just helping me survive — it's investing in the future of products and content that will 
            make the world better for everyday people and animals.
          </p>
          <div className="text-center">
            <p className="text-retro-green/90 font-retro text-lg mb-6">
              "I'm not just selling stuff — I'm funding the foundation of something that will change lives."
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="glass-dark rounded-3xl p-8 border border-retro-purple/30">
            <h3 className="text-3xl font-pixel text-retro-purple mb-4 animate-glow">
              WANT TO BE PART OF THE JOURNEY?
            </h3>
            <p className="text-retro-blue/90 font-retro mb-6 leading-relaxed">
              Follow my progress, support the mission, or just enjoy watching someone build something meaningful from the ground up.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link 
                to="/shop"
                className="bg-gradient-to-r from-retro-green via-retro-blue to-retro-purple text-retro-darkest px-8 py-4 rounded-xl font-pixel hover:from-retro-purple hover:via-retro-pink hover:to-retro-yellow transform hover:scale-110 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-green/50 hover:border-retro-purple/50"
              >
                SUPPORT THE MISSION 🛒
              </Link>
              <Link 
                to="/roadmap"
                className="bg-gradient-to-r from-retro-pink to-retro-purple text-white px-8 py-4 rounded-xl font-pixel hover:from-retro-purple hover:to-retro-blue transform hover:scale-110 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-pink/50 hover:border-retro-blue/50"
              >
                SEE THE PLAN 🗺️
              </Link>
              <Link 
                to="/"
                className="bg-gradient-to-r from-retro-yellow to-retro-orange text-retro-darkest px-8 py-4 rounded-xl font-pixel hover:from-retro-orange hover:to-retro-red transform hover:scale-110 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-yellow/50 hover:border-retro-red/50"
              >
                BACK TO STORY 🏠
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhoAmI;
