import React from 'react';

const ProductCard = ({ item }) => {
  const handleReelClick = () => {
    window.open(item.instagramReel, '_blank');
  };

  const handleSocialMedia = (platform) => {
    if (platform === 'facebook') {
      alert(`Check Facebook Marketplace for "${item.name}" - search for BuyMyStuff.com! 📱`);
    } else if (platform === 'instagram') {
      window.open('https://www.instagram.com/BuyMyStuffDotCom/', '_blank');
    }
  };

  return (
    <div className="glass-dark rounded-2xl overflow-hidden animate-fade-in hover:animate-glow border border-retro-pink/30 hover:border-retro-pink/60 transition-all duration-500 group">
      {/* Instagram Reel Display */}
      <div className="relative overflow-hidden cursor-pointer" onClick={handleReelClick}>
        <img
          src={item.reelThumbnail}
          painter={item.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500 filter group-hover:brightness-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-retro-darkest/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Instagram Reel Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="glass rounded-full p-4 border border-retro-pink/50 group-hover:animate-glow">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
              <div className="w-0 h-0 border-l-[8px] border-l-white border-y-[6px] border-y-transparent ml-1"></div>
            </div>
          </div>
        </div>

        {/* Instagram Badge */}
        <div className="absolute top-2 left-2 px-2 py-1 glass rounded-full border border-pink-500/50">
          <span className="text-xs font-pixel text-pink-400">📸 REEL</span>
        </div>

        {/* Price Badge */}
        <div className="absolute top-2 right-2 px-2 py-1 glass rounded-full border border-retro-green/50">
          <span className="text-xs font-pixel text-retro-green">${item.price}</span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-retro font-bold text-retro-pink mb-2 group-hover:text-retro-yellow transition-colors duration-300">
          {item.name}
        </h3>
        
        <div className="space-y-3">
          <p className="text-xs font-retro text-retro-yellow/80 text-center">
            Watch the reel, then find it on:
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => handleSocialMedia('facebook')}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-2 rounded-lg font-pixel text-xs hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-300 border border-blue-500/50"
            >
              📱 MARKETPLACE
            </button>
            <button
              onClick={() => handleSocialMedia('instagram')}
              className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-3 py-2 rounded-lg font-pixel text-xs hover:from-pink-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 border border-pink-500/50"
            >
              📸 PROFILE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
