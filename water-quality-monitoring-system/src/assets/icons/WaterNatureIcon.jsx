import React from 'react';

const WaterNatureIcon = ({ width = 50, height = 50, className = "" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      width={width} 
      height={height} 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background Circle (Nature) */}
      <circle cx="50" cy="50" r="48" fill="#e0f2f1" stroke="#00bfa5" strokeWidth="2"/>
      
      {/* Tree Trunk */}
      <rect x="45" y="60" width="10" height="20" fill="#5d4037" rx="2" />
      
      {/* Tree Leaves (Nature) */}
      <circle cx="50" cy="45" r="18" fill="#4caf50" />
      <circle cx="38" cy="52" r="14" fill="#81c784" />
      <circle cx="62" cy="52" r="14" fill="#66bb6a" />
      
      {/* Water Droplet (Inside the tree - symbolizes water protecting nature) */}
      <path d="M50 30 C 40 45, 35 55, 50 70 C 65 55, 60 45, 50 30 Z" fill="#00bcd4" opacity="0.9"/>
      <path d="M50 38 C 45 48, 42 55, 50 63 C 58 55, 55 48, 50 38 Z" fill="#e0f7fa" opacity="0.6"/>
      
      {/* Sparkles (Shows intelligence/tech) */}
      <circle cx="20" cy="20" r="3" fill="#ffeb3b" />
      <circle cx="80" cy="25" r="2" fill="#ffeb3b" />
      <circle cx="75" cy="80" r="2.5" fill="#ffeb3b" />
    </svg>
  );
};

export default WaterNatureIcon;