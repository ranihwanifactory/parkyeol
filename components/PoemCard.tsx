import React from 'react';
import { PARK_YEOL_POEM } from '../constants';

const PoemCard: React.FC = () => {
  return (
    <div className="w-full max-w-3xl mx-auto my-20 p-8 md:p-12 border-l-4 border-rebel-red bg-rebel-gray/20 relative overflow-hidden group hover:bg-rebel-gray/30 transition-colors duration-500">
      <div className="absolute -right-10 -bottom-10 text-9xl text-rebel-red opacity-10 font-serif font-black select-none pointer-events-none group-hover:scale-110 transition-transform duration-700">
        犬
      </div>
      
      <h3 className="text-3xl font-serif font-bold text-rebel-white mb-8 border-b border-gray-700 pb-4 inline-block">
        {PARK_YEOL_POEM.title}
      </h3>
      
      <div className="space-y-2 text-lg md:text-xl font-serif text-gray-300 leading-loose">
        {PARK_YEOL_POEM.lines.map((line, index) => (
          <p key={index} className="hover:text-rebel-red transition-colors duration-200 cursor-default">
            {line}
          </p>
        ))}
      </div>

      <p className="mt-8 text-sm text-gray-500 font-sans border-t border-gray-700 pt-4">
        {PARK_YEOL_POEM.description}
      </p>
    </div>
  );
};

export default PoemCard;