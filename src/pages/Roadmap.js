import React from 'react';
import { Link } from 'react-router-dom';

const Roadmap = () => {
  const phases = [
    {
      phase: "PHASE 1: FOUNDATION",
      status: "current",
      title: "Core Website Launch",
      description: "Building the foundation with authentic storytelling and clear purpose",
      milestones: [
        "✅ Launch BuyMyStuff.com homepage (COMPLETED)",
        "✅ Create authentic seller introduction (COMPLETED)",
        "✅ Establish call-to-action for supporting the cause (COMPLETED)",
        "🔄 Implement simple, clean item categories (IN PROGRESS)",
        "⏳ Add 'About' section with real story and mission",
        "⏳ Include optional donation options for supporters"
      ],
      timeline: "Month 1-2",
      color: "retro-green"
    },
    {
      phase: "PHASE 2: GRASSROOTS MARKETING",
      status: "upcoming",
      title: "QR Code T-Shirt Campaign",
      description: "Launching ridiculous, attention-grabbing marketing that's impossible to ignore",
      milestones: [
        "⏳ Design fun, ironic QR code T-shirts",
        "⏳ Create multiple shirt designs (absurd, self-aware, meme-worthy)",
        "⏳ Wear shirts everywhere and document the reactions",
        "⏳ Track QR code scans and engagement",
        "⏳ Build word-of-mouth through ridiculous marketing"
      ],
      timeline: "Month 2-3",
      color: "retro-blue"
    },
    {
      phase: "PHASE 3: VIRAL CONTENT STRATEGY",
      status: "future",
      title: "Social Media & Meme Culture",
      description: "Turning the concept into weird, funny content that spreads naturally",
      milestones: [
        "⏳ Create TikTok/Instagram videos making fun of the concept",
        "⏳ Document behind-the-scenes moments of 'selling junk'",
        "⏳ Live-stream item listings and reactions",
        "⏳ Build community around the absurdity of it all",
        "⏳ Partner with other creators for collaborative content"
      ],
      timeline: "Month 3-4",
      color: "retro-purple"
    },
    {
      phase: "PHASE 4: TRANSPARENCY & STORYTELLING",
      status: "vision",
      title: "Real Story & Mission Sharing",
      description: "Opening up about the real purpose: survival, philanthropy, and helping dogs",
      milestones: [
        "⏳ Create detailed 'Why' page with real photos and context",
        "⏳ Share the honest story: raising capital to survive",
        "⏳ Introduce the dog rescue charity vision",
        "⏳ Document the journey with authentic content",
        "⏳ Build emotional connection through transparency"
      ],
      timeline: "Month 4-5",
      color: "retro-yellow"
    },
    {
      phase: "PHASE 5: PHILANTHROPY & SCALING",
      status: "vision",
      title: "Building Something Bigger",
      description: "Transitioning from survival mode to building a philanthropic production company",
      milestones: [
        "⏳ Launch nonprofit production company",
        "⏳ Fund and establish dog rescue charity",
        "⏳ Help others build similar grassroots charitable projects",
        "⏳ Scale the model to support multiple causes",
        "⏳ Create sustainable impact beyond just selling stuff"
      ],
      timeline: "Month 6+",
      color: "retro-pink"
    }
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case "current": return "🚀";
      case "upcoming": return "⏳";
      case "future": return "🔮";
      case "vision": return "👑";
      default: return "📋";
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case "current": return "CURRENT PHASE";
      case "upcoming": return "NEXT UP";
      case "future": return "ON THE HORIZON";
      case "vision": return "THE VISION";
      default: return "PLANNED";
    }
  };

  return (
    <div className="min-h-screen scanlines pt-24">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-pixel text-retro-pink mb-6 animate-slide-up glitch" data-text="THE ROADMAP">
            THE ROADMAP
          </h1>
          <p className="text-xl text-retro-blue/80 font-retro mb-8 animate-fade-in">
            From selling random stuff to building a dog rescue charity — here's the real plan that blends humor, survival, and genuine purpose.
          </p>
        </div>

        {/* Roadmap Timeline */}
        <div className="space-y-12">
          {phases.map((phase, index) => (
            <div key={index} className="relative">
              {/* Timeline Line */}
              {index < phases.length - 1 && (
                <div className="absolute left-8 top-20 w-1 h-32 bg-gradient-to-b from-retro-pink/50 to-retro-blue/50 z-0"></div>
              )}
              
              <div className="glass-dark rounded-3xl p-8 border border-retro-pink/30 relative z-10">
                <div className="flex items-start space-x-6">
                  {/* Phase Icon */}
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl bg-${phase.color}/20 border-2 border-${phase.color}/50`}>
                      {getStatusIcon(phase.status)}
                    </div>
                  </div>

                  {/* Phase Content */}
                  <div className="flex-grow">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className={`text-sm font-pixel px-3 py-1 rounded-full bg-${phase.color}/20 text-${phase.color} border border-${phase.color}/50`}>
                        {getStatusText(phase.status)}
                      </span>
                      <span className="text-sm font-retro text-retro-blue/60">
                        {phase.timeline}
                      </span>
                    </div>

                    <h2 className="text-3xl font-pixel text-retro-yellow mb-2">
                      {phase.phase}
                    </h2>
                    <h3 className="text-xl font-retro text-retro-blue mb-3">
                      {phase.title}
                    </h3>
                    <p className="text-retro-blue/80 font-retro mb-6 leading-relaxed">
                      {phase.description}
                    </p>

                    {/* Milestones */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {phase.milestones.map((milestone, milestoneIndex) => (
                        <div key={milestoneIndex} className="flex items-center space-x-2 text-sm">
                          <span className="text-lg">{milestone.split(' ')[0]}</span>
                          <span className="text-retro-blue/80 font-retro">{milestone.substring(milestone.indexOf(' ') + 1)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* The Real Mission */}
        <div className="mt-16 text-center">
          <div className="glass-dark rounded-3xl p-12 border border-retro-green/30">
            <h2 className="text-4xl font-pixel text-retro-green mb-6 animate-glow">
              THE REAL MISSION
            </h2>
            <p className="text-xl text-retro-blue/90 font-retro mb-8 leading-relaxed max-w-4xl mx-auto">
              This isn't just about selling stuff — it's about survival, transparency, and building something meaningful. 
              Every purchase helps me stay afloat while working toward creating a dog rescue charity and nonprofit production company.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="glass rounded-2xl p-6 border border-retro-pink/30">
                <div className="text-3xl mb-3">🏠</div>
                <h3 className="text-lg font-pixel text-retro-pink mb-2">SURVIVAL FIRST</h3>
                <p className="text-sm text-retro-blue/80 font-retro">Honest about needing capital to survive and thrive</p>
              </div>
              <div className="glass rounded-2xl p-6 border border-retro-blue/30">
                <div className="text-3xl mb-3">🐕</div>
                <h3 className="text-lg font-pixel text-retro-blue mb-2">DOG RESCUE VISION</h3>
                <p className="text-sm text-retro-blue/80 font-retro">Building toward funding a dog rescue charity</p>
              </div>
              <div className="glass rounded-2xl p-6 border border-retro-green/30">
                <div className="text-3xl mb-3">🎬</div>
                <h3 className="text-lg font-pixel text-retro-green mb-2">PRODUCTION COMPANY</h3>
                <p className="text-sm text-retro-blue/80 font-retro">Creating a nonprofit to help others with similar projects</p>
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-retro-yellow/90 font-retro text-lg">
                "I'm selling my stuff because I need to survive, but I'm also building toward something bigger — helping dogs and creating a platform for others to do the same."
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <Link 
                  to="/shop"
                  className="bg-gradient-to-r from-retro-green via-retro-blue to-retro-purple text-retro-darkest px-8 py-4 rounded-xl font-pixel hover:from-retro-purple hover:via-retro-pink hover:to-retro-yellow transform hover:scale-110 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-green/50 hover:border-retro-purple/50 text-center"
                >
                  BUY MY STUFF & HELP
                </Link>
                <Link 
                  to="/support"
                  className="bg-gradient-to-r from-retro-pink to-retro-purple text-white px-8 py-4 rounded-xl font-pixel hover:from-retro-purple hover:to-retro-blue transform hover:scale-110 hover:animate-glow transition-all duration-300 shadow-lg border-2 border-retro-pink/50 hover:border-retro-blue/50 text-center"
                >
                  DIRECT DONATION
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
