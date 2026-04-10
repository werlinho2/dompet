'use client';

import React from 'react';
import { Dog, Cat, Bone, Fish, Heart, Stethoscope, Star } from 'lucide-react';

export default function PetBackgroundPattern() {
  const icons = [Dog, Cat, Bone, Fish, Heart, Stethoscope, Star];
  
  // Generating a highly dense static grid of icons to fill the background
  const gridRows = 9;
  const gridCols = 16;
  const elements = [];

  for (let r = 0; r < gridRows; r++) {
    for (let c = 0; c < gridCols; c++) {
      const RandomIcon = icons[(r + c) % icons.length];
      const leftPos = (100 / gridCols) * c + ((r % 2) * 5); // offset odd rows
      const topPos = (100 / gridRows) * r;
      
      elements.push(
        <div 
          key={`${r}-${c}`}
          style={{
            position: 'absolute',
            left: `${leftPos}%`,
            top: `${topPos}%`,
            opacity: 0.07, // Aparecendo mais, como solicitado 
            transform: `rotate(${((r*10) + (c*15)) % 360}deg)`,
            pointerEvents: 'none'
          }}
        >
          <RandomIcon size={22} color="var(--color-primary-dark)" />
        </div>
      );
    }
  }

  return (
    <div style={{
      position: 'absolute',
      top: 0, left: 0, right: 0, bottom: 0,
      overflow: 'hidden',
      zIndex: 0,
      pointerEvents: 'none'
    }}>
      {elements}
    </div>
  );
}
