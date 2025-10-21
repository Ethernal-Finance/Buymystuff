import React from 'react';
import { Link } from 'react-router-dom';

const MiniMap = () => {
  const currentPhase = {
    phase: "PHASE 1",
    title: "Core Website Launch",
    progress: 75,
    nextMilestone: "Add 'About' section with real story"
  };

  const upcomingPhases = [
    {
      phase: "PHASE 2",
      title: "QR Code T-Shirt Campaign",
      timeline: "Month 2-3"
    },
    {
      phase: "PHASE 3", 
      title: "Viral Social Media Strategy",
      timeline: "Month 3-4"
    },
    {
      phase: "PHASE 4",
      title: "Real Story & Mission Sharing",
      timeline: "Month 4-5"
    },
    {
      phase: "PHASE 5",
      title: "Dog Rescue Charity Launch",
      timeline: "Month 6+"
    }
  ];

  return (
    <div className="glass-dark rounded-3xl p-8 border border-retro-purple/30">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-pixel text-retro-purple mb-3 animate-glow">
          THE JOURNEY
        </h2>
        <p className="text-retro-blue/80 font-retro">
          From selling stuff to saving dogs — track our progress
        </p>
      </div>

      {/* Current Phase */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-pixel text-retro-green">
            {currentPhase.phase}: {currentPhase.title}
          </h3>
          <span className="text-sm font-pixel text-retro-yellow bg-retro-green/20 px-3 py-1 rounded-full border border-retro-green/50">
            CURRENT
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="w-full bg-retro-darkest/50 rounded-full h-3 border border-retro-green/30">
            <div 
              className="bg-gradient-to-r from-retro-green to-retro-blue h-3 rounded-full transition-all duration-500"
              style={{ width: `${currentPhase.progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs font-retro text-retro-blue/60 mt-1">
            <span>Started</span>
            <span>{currentPhase.progress}% Complete</span>
            <span>Goal</span>
          </div>
        </div>

        <p className="text-retro-blue/80 font-retro text-sm">
          Next milestone: {currentPhase.nextMilestone}
        </p>
      </div>

      {/* Upcoming Phases */}
      <div className="space-y-4 mb-6">
        <h4 className="text-lg font-pixel text-retro-yellow mb-3">
          COMING UP
        </h4>
        {upcomingPhases.map((phase, index) => (
          <div key={index} className="flex items-center justify-between p-3 glass rounded-xl border border-retro-blue/20">
            <div>
              <span className="text-sm font-pixel text-retro-blue">{phase.phase}</span>
              <p className="text-xs font-retro text-retro-blue/70">{phase.title}</p>
            </div>
            <span className="text-xs font-retro text-retro-blue/60 bg-retro-blue/10 px-2 py-1 rounded border border-retro-blue/30">
              {phase.timeline}
            </span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center">
        <Link 
          to="/roadmap"
          className="inline-block bg-gradient-to-r from-retro-purple to-retro-pink text-white px-6 py-3 rounded-xl font-pixel text-sm hover:from-retro-pink hover:to-retro-purple transform hover:scale-105 hover:animate-glow transition-all duration-300 shadow-lg border border-retro-purple/50"
        >
          VIEW FULL ROADMAP
        </Link>
      </div>
    </div>
  );
};

export default MiniMap;
