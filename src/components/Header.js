import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="glass fixed top-0 left-0 right-0 z-50 border-b border-retro-pink/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="text-3xl font-pixel text-retro-pink animate-pixel-bounce group-hover:animate-glow">
              🎮
            </div>
            <div className="text-2xl font-retro font-bold bg-gradient-to-r from-retro-pink via-retro-purple to-retro-blue bg-clip-text text-transparent glitch" data-text="BuyMyStuff.com">
              BuyMyStuff.com
            </div>
            <div className="text-xs font-pixel text-retro-yellow/80 hidden sm:block">
              THE STORY
            </div>
          </Link>
          
          <nav className="hidden md:flex space-x-4">
            <Link 
              to="/shop" 
              className="bg-gradient-to-r from-retro-green to-retro-blue text-retro-darkest font-pixel font-bold px-6 py-3 rounded-xl hover:from-retro-blue hover:to-retro-purple transform hover:scale-110 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-green/50 hover:border-retro-blue/50 mr-4"
            >
              HOW TO BUY
            </Link>
            <Link 
              to="/" 
              className="text-retro-blue hover:text-retro-yellow transition-all duration-300 font-retro font-medium px-4 py-2 rounded-lg hover:bg-retro-pink/20 hover:backdrop-blur-sm border border-transparent hover:border-retro-pink/50"
            >
              THE STORY
            </Link>
            <Link 
              to="/who-am-i" 
              className="text-retro-blue hover:text-retro-yellow transition-all duration-300 font-retro font-medium px-4 py-2 rounded-lg hover:bg-retro-pink/20 hover:backdrop-blur-sm border border-transparent hover:border-retro-pink/50"
            >
              ABOUT ME
            </Link>
            <Link 
              to="/roadmap" 
              className="text-retro-blue hover:text-retro-yellow transition-all duration-300 font-retro font-medium px-4 py-2 rounded-lg hover:bg-retro-pink/20 hover:backdrop-blur-sm border border-transparent hover:border-retro-pink/50"
            >
              ROADMAP
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex space-x-2">
            <Link 
              to="/shop" 
              className="bg-gradient-to-r from-retro-green to-retro-blue text-retro-darkest font-pixel font-bold px-3 py-2 rounded-lg hover:from-retro-blue hover:to-retro-purple transform hover:scale-105 transition-all duration-300 border border-retro-green/50 text-xs"
            >
              BUY
            </Link>
            <Link 
              to="/who-am-i" 
              className="text-retro-blue hover:text-retro-yellow transition-all duration-300 font-retro font-medium px-3 py-2 rounded-lg hover:bg-retro-pink/20 border border-retro-pink/50 text-xs"
            >
              ABOUT ME
            </Link>
            <Link 
              to="/roadmap" 
              className="text-retro-blue hover:text-retro-yellow transition-all duration-300 font-retro font-medium px-3 py-2 rounded-lg hover:bg-retro-pink/20 border border-retro-pink/50 text-xs"
            >
              ROADMAP
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
