import React from 'react';
import { Section } from '../types';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: Section) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-rebel-black">
      {/* Background Graphic Element */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rebel-red rounded-full blur-[120px]"></div>
      </div>

      <div className="z-10 text-center px-4 max-w-4xl mx-auto space-y-8 animate-fade-in">
        <h2 className="text-rebel-red font-serif font-bold tracking-widest text-xl md:text-2xl uppercase mb-2">
          Anarchist & Independence Activist
        </h2>
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-rebel-white font-serif tracking-tighter leading-none">
          박열
          <span className="block text-4xl md:text-6xl mt-4 text-rebel-gray opacity-80 font-sans font-bold">
            (Park Yeol)
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mt-6">
          "권력에 굴복하지 않는 자유로운 영혼, 제국주의 심장부를 겨눈 아나키스트."
        </p>

        <div className="pt-12 flex flex-col md:flex-row gap-4 justify-center">
          <button 
            onClick={() => onNavigate(Section.BIOGRAPHY)}
            className="px-8 py-3 border-2 border-rebel-red text-rebel-red font-bold hover:bg-rebel-red hover:text-white transition-all duration-300 uppercase tracking-widest"
          >
            그의 일대기
          </button>
          <button 
            onClick={() => onNavigate(Section.CHAT)}
            className="px-8 py-3 bg-rebel-white text-rebel-black border-2 border-rebel-white font-bold hover:bg-gray-300 transition-all duration-300 uppercase tracking-widest"
          >
            박열과 대화하기
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 animate-bounce text-rebel-red">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;