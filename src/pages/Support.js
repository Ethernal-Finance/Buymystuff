import React from 'react';
import { Link } from 'react-router-dom';

const Support = () => {
  return (
    <div className="min-h-screen scanlines pt-24">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-pixel text-retro-green mb-6 animate-slide-up glitch" data-text="SUPPORT THE MISSION">
            SUPPORT THE MISSION
          </h1>
          <p className="text-xl text-retro-blue/80 font-retro mb-8 animate-fade-in">
            Direct support coming soon! Help fuel the dream in the meantime.
          </p>
        </div>

        {/* Coming Soon Section */}
        <div className="glass-dark rounded-3xl p-12 border border-retro-green/30 mb-16 text-center">
          <div className="text-8xl mb-6 animate-bounce-slow">🚀</div>
          <h2 className="text-4xl font-pixel text-retro-green mb-6 animate-glow">
            DIRECT DONATION COMING SOON!
          </h2>
          <p className="text-xl text-retro-blue/90 font-retro leading-relaxed max-w-4xl mx-auto mb-8">
            We're setting up a secure, direct donation system so you can support the mission immediately. 
            In the meantime, you can still help by buying my stuff or sharing the story!
          </p>
          
          {/* Temporary Graphics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="glass rounded-2xl p-6 border border-retro-blue/30">
              <div className="text-6xl mb-4 animate-pulse">💳</div>
              <h3 className="text-xl font-pixel text-retro-blue mb-3">SECURE PAYMENTS</h3>
              <p className="text-retro-blue/80 font-retro text-sm">
                Setting up safe, encrypted donation processing
              </p>
            </div>
            
            <div className="glass rounded-2xl p-6 border border-retro-purple/30">
              <div className="text-6xl mb-4 animate-pulse">⚡</div>
              <h3 className="text-xl font-pixel text-retro-purple mb-3">INSTANT SUPPORT</h3>
              <p className="text-retro-blue/80 font-retro text-sm">
                Quick, easy donations to fuel the mission
              </p>
            </div>
            
            <div className="glass rounded-2xl p-6 border border-retro-yellow/30">
              <div className="text-6xl mb-4 animate-pulse">🎯</div>
              <h3 className="text-xl font-pixel text-retro-yellow mb-3">MISSION FOCUSED</h3>
              <p className="text-retro-blue/80 font-retro text-sm">
                Every dollar goes toward the bigger vision
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <h3 className="text-2xl font-pixel text-retro-pink mb-4">SETUP PROGRESS</h3>
            <div className="w-full bg-retro-darkest rounded-full h-4 mb-2">
              <div 
                className="bg-gradient-to-r from-retro-green to-retro-blue h-4 rounded-full animate-fade-in" 
                style={{ width: '75%' }}
              ></div>
            </div>
            <p className="text-retro-blue/80 font-retro">75% Complete - Almost ready!</p>
          </div>
        </div>

        {/* Alternative Support Options */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="glass-dark rounded-3xl p-8 border border-retro-pink/30">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4 animate-pixel-bounce">🛒</div>
              <h3 className="text-3xl font-pixel text-retro-pink mb-4">
                BUY MY STUFF
              </h3>
            </div>
            <p className="text-retro-blue/90 font-retro leading-relaxed mb-6">
              The best way to support right now! Every purchase directly funds the mission and helps me survive while building something bigger.
            </p>
            <Link 
              to="/shop"
              className="inline-block w-full bg-gradient-to-r from-retro-pink to-retro-purple text-white px-8 py-4 rounded-xl font-pixel hover:from-retro-purple hover:to-retro-blue transform hover:scale-105 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-pink/50 text-center"
            >
              SHOP MY STUFF
            </Link>
          </div>

          <div className="glass-dark rounded-3xl p-8 border border-retro-blue/30">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4 animate-pixel-bounce">📢</div>
              <h3 className="text-3xl font-pixel text-retro-blue mb-4">
                SHARE THE STORY
              </h3>
            </div>
            <p className="text-retro-blue/90 font-retro leading-relaxed mb-6">
              Help spread the word! Share my story on social media, tell your friends about the mission, and help build the community.
            </p>
            <button className="w-full bg-gradient-to-r from-retro-blue to-retro-purple text-white px-8 py-4 rounded-xl font-pixel hover:from-retro-purple hover:to-retro-pink transform hover:scale-105 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-blue/50">
              SHARE THE MISSION
            </button>
          </div>
        </div>

        {/* Mission Reminder */}
        <div className="glass-dark rounded-3xl p-10 border border-retro-yellow/30 text-center">
          <div className="text-6xl mb-6">🌟</div>
          <h3 className="text-3xl font-pixel text-retro-yellow mb-6">
            REMEMBER THE MISSION
          </h3>
          <p className="text-xl text-retro-blue/90 font-retro leading-relaxed max-w-4xl mx-auto mb-8">
            Every bit of support helps me build products and entertainment that will make the world better for everyday people and animals. 
            Your help is funding the foundation of something meaningful.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link 
              to="/"
              className="bg-gradient-to-r from-retro-green to-retro-blue text-retro-darkest px-8 py-4 rounded-xl font-pixel hover:from-retro-blue hover:to-retro-purple transform hover:scale-110 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-green/50 text-center"
            >
              BACK TO THE STORY
            </Link>
            <Link 
              to="/roadmap"
              className="bg-gradient-to-r from-retro-pink to-retro-purple text-white px-8 py-4 rounded-xl font-pixel hover:from-retro-purple hover:to-retro-blue transform hover:scale-110 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-pink/50 text-center"
            >
              VIEW ROADMAP
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
