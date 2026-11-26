import React from 'react';

const PARTICLES = [
  { id: 0, x: 12, y: 18, size: 2, duration: 11, delay: 0.4, color: '#2c67ed', mobile: true },
  { id: 1, x: 84, y: 14, size: 3, duration: 14, delay: 1.2, color: '#00f0ff', mobile: true },
  { id: 2, x: 28, y: 42, size: 2, duration: 13, delay: 2.1, color: '#ff007f', mobile: true },
  { id: 3, x: 72, y: 38, size: 2.5, duration: 16, delay: 0.8, color: '#2c67ed', mobile: true },
  { id: 4, x: 18, y: 74, size: 3, duration: 12, delay: 1.7, color: '#00f0ff', mobile: true },
  { id: 5, x: 88, y: 68, size: 2, duration: 15, delay: 2.9, color: '#ff007f', mobile: true },
  { id: 6, x: 46, y: 86, size: 2.5, duration: 14, delay: 0.3, color: '#2c67ed', mobile: true },
  { id: 7, x: 64, y: 90, size: 2, duration: 17, delay: 3.4, color: '#00f0ff', mobile: true },
  { id: 8, x: 6, y: 52, size: 2, duration: 13, delay: 1.1, color: '#ff007f', mobile: false },
  { id: 9, x: 38, y: 22, size: 3, duration: 18, delay: 2.5, color: '#2c67ed', mobile: false },
  { id: 10, x: 56, y: 12, size: 2, duration: 12, delay: 0.9, color: '#00f0ff', mobile: false },
  { id: 11, x: 92, y: 46, size: 2.5, duration: 15, delay: 3.1, color: '#2c67ed', mobile: false },
  { id: 12, x: 48, y: 60, size: 2, duration: 16, delay: 1.8, color: '#ff007f', mobile: false },
  { id: 13, x: 78, y: 78, size: 3, duration: 14, delay: 0.6, color: '#00f0ff', mobile: false },
  { id: 14, x: 22, y: 92, size: 2, duration: 17, delay: 2.3, color: '#2c67ed', mobile: false },
  { id: 15, x: 60, y: 48, size: 2.5, duration: 13, delay: 4.0, color: '#00f0ff', mobile: false },
];

export default function CyberBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#050609]">
      {/* Pure CSS Radial Glow Orbs (zero GPU blur passes for smooth mobile scrolling) */}
      <div
        className="absolute -top-36 -left-36 w-[380px] h-[380px] md:w-[620px] md:h-[620px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(44, 103, 237, 0.22) 0%, rgba(44, 103, 237, 0) 70%)',
        }}
      />
      <div
        className="absolute top-1/3 -right-36 w-[340px] h-[340px] md:w-[560px] md:h-[560px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.14) 0%, rgba(0, 240, 255, 0) 70%)',
        }}
      />
      <div
        className="absolute -bottom-36 left-1/4 w-[360px] h-[360px] md:w-[600px] md:h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255, 0, 127, 0.14) 0%, rgba(255, 0, 127, 0) 70%)',
        }}
      />
      <div
        className="hidden md:block absolute bottom-1/3 left-10 w-[440px] h-[440px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.14) 0%, rgba(168, 85, 247, 0) 70%)',
        }}
      />

      {/* Cyber Grid Pattern */}
      <div className="absolute inset-0 cyber-grid opacity-60 md:opacity-70" />
      <div className="hidden md:block absolute inset-0 cyber-grid-dense opacity-40" />

      {/* Lightweight Floating Data Particles (8 on mobile, 16 on desktop) */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className={`absolute rounded-full opacity-55 animate-pulse ${p.mobile ? 'block' : 'hidden md:block'}`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      {/* Subtle Scanline Overlay */}
      <div className="scanline" />

      {/* Cyberpunk Vignette Edge Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-transparent to-[#050608]/80 pointer-events-none" />
    </div>
  );
}
