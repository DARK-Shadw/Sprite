import React from 'react';

export default function Header() {
  return (
    <header className="relative bg-retro-black border-b-4 border-retro-bright py-6 mb-8 overflow-hidden">
      {/* CRT Scanline Effect */}
      <div className="scanline" />

      <div className="relative z-10 container mx-auto px-4">
        <h1 className="text-retro-bright font-pixel text-2xl md:text-4xl text-center text-shadow-retro glow-green animate-crt-flicker">
          PIXEL ART SPRITE EDITOR
        </h1>
        <p className="text-retro-cream font-retro text-center mt-2 text-sm md:text-base">
          A Retro-Inspired Creation Tool
        </p>
      </div>

      {/* Decorative pixels */}
      <div className="absolute top-4 left-4 w-4 h-4 bg-retro-bright animate-pulse" />
      <div className="absolute top-4 right-4 w-4 h-4 bg-retro-bright animate-pulse" />
      <div className="absolute bottom-4 left-4 w-4 h-4 bg-retro-light animate-pulse" />
      <div className="absolute bottom-4 right-4 w-4 h-4 bg-retro-light animate-pulse" />
    </header>
  );
}
