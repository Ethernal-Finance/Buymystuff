import React from 'react';

const MarketplaceItem = ({ item }) => {
  const handleFacebookClick = () => {
    window.open(item.facebookMarketplace, '_blank');
  };

  const handleListingClick = () => {
    if (item.status === 'available') {
      window.open(item.facebookListing, '_blank');
    } else {
      alert('This item has been sold! Check my Facebook Marketplace for other available items.');
    }
  };

  const getStatusBadge = () => {
    if (item.status === 'sold') {
      return (
        <div className="absolute top-2 right-2 px-2 py-1 glass rounded-full border border-red-500/50">
          <span className="text-xs font-pixel text-red-400">SOLD</span>
        </div>
      );
    } else {
      return (
        <div className="absolute top-2 right-2 px-2 py-1 glass rounded-full border border-retro-green/50">
          <span className="text-xs font-pixel text-retro-green">AVAILABLE</span>
        </div>
      );
    }
  };

  return (
    <div className={`glass-dark rounded-2xl overflow-hidden animate-fade-in hover:animate-glow border transition-all duration-500 group ${
      item.status === 'sold' 
        ? 'border-red-500/30 hover:border-red-500/60 opacity-75' 
        : 'border-retro-pink/30 hover:border-retro-pink/60'
    }`}>
      {/* Item Image */}
      <div className="relative overflow-hidden cursor-pointer" onClick={handleListingClick}>
        <img
          src={item.image}
          alt={item.name}
          className={`w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500 filter group-hover:brightness-110 ${
            item.status === 'sold' ? 'grayscale' : ''
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-retro-darkest/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {getStatusBadge()}

        {/* Facebook Marketplace Badge */}
        <div className="absolute top-2 left-2 px-2 py-1 glass rounded-full border border-blue-500/50">
          <span className="text-xs font-pixel text-blue-400">📱 FB</span>
        </div>

        {/* Price Badge */}
        <div className="absolute bottom-2 right-2 px-2 py-1 glass rounded-full border border-retro-yellow/50">
          <span className="text-xs font-pixel text-retro-yellow">${item.price}</span>
        </div>

        {/* Click to View Overlay */}
        {item.status === 'available' && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="glass rounded-full p-4 border border-blue-500/50">
              <span className="text-sm font-pixel text-blue-400">CLICK TO VIEW</span>
            </div>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className={`text-lg font-retro font-bold mb-2 transition-colors duration-300 ${
          item.status === 'sold' 
            ? 'text-gray-500 line-through' 
            : 'text-retro-pink group-hover:text-retro-yellow'
        }`}>
          {item.name}
        </h3>
        
        <p className="text-retro-blue/80 mb-4 text-sm leading-relaxed font-retro">
          {item.description}
        </p>
        
        <div className="space-y-3">
          <p className="text-xs font-retro text-retro-yellow/80 text-center">
            {item.status === 'sold' ? 'This item has been sold!' : 'Available on Facebook Marketplace'}
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleFacebookClick}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-2 rounded-lg font-pixel text-xs hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-300 border border-blue-500/50"
            >
              📱 MY PROFILE
            </button>
            {item.status === 'available' && (
              <button
                onClick={handleListingClick}
                className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white px-3 py-2 rounded-lg font-pixel text-xs hover:from-green-700 hover:to-green-800 transform hover:scale-105 transition-all duration-300 border border-green-500/50"
              >
                💬 VIEW LISTING
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketplaceItem;
