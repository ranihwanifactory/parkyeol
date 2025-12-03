import React from 'react';
import { TIMELINE_DATA } from '../constants';
import { TimelineEvent } from '../types';

const Timeline: React.FC = () => {
  return (
    <section className="py-20 px-4 md:px-8 bg-rebel-black">
      <h2 className="text-4xl md:text-5xl font-serif font-bold text-center text-rebel-white mb-16">
        <span className="text-rebel-red">저항</span>의 발자취
      </h2>

      <div className="max-w-4xl mx-auto relative">
        {/* Center Line */}
        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 h-full w-0.5 bg-gray-800"></div>

        {TIMELINE_DATA.map((event: TimelineEvent, index: number) => {
          const isEven = index % 2 === 0;
          return (
            <div key={index} className={`relative flex items-center mb-12 md:mb-24 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-rebel-red border-4 border-rebel-black z-10 shadow-[0_0_10px_rgba(217,4,4,0.8)]"></div>

              {/* Content Box */}
              <div className={`ml-12 md:ml-0 w-full md:w-[45%] p-6 rounded bg-stone-900 border border-stone-800 hover:border-rebel-red transition-colors duration-300 group ${isEven ? 'md:mr-auto' : 'md:ml-auto'}`}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-rebel-red font-bold text-xl md:text-2xl font-serif">{event.year}</span>
                  <span className={`text-xs px-2 py-0.5 rounded border ${
                    event.category === 'resistance' ? 'border-rebel-red text-rebel-red' : 
                    event.category === 'personal' ? 'border-purple-500 text-purple-500' : 'border-gray-500 text-gray-500'
                  }`}>
                    {event.category.toUpperCase()}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-rebel-red transition-colors">{event.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed text-justify">
                  {event.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Timeline;