import React, { useRef } from 'react';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import ChatInterface from './components/ChatInterface';
import PoemCard from './components/PoemCard';
import { Section } from './types';

const App: React.FC = () => {
  const bioRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (section: Section) => {
    if (section === Section.BIOGRAPHY && bioRef.current) {
      bioRef.current.scrollIntoView({ behavior: 'smooth' });
    } else if (section === Section.CHAT && chatRef.current) {
      chatRef.current.scrollIntoView({ behavior: 'smooth' });
    } else if (section === Section.HERO && heroRef.current) {
      heroRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-rebel-black text-white font-sans selection:bg-rebel-red selection:text-white">
      {/* Navigation Bar (Simple sticky) */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-rebel-black/90 backdrop-blur-sm border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div 
          onClick={() => handleNavigate(Section.HERO)}
          className="text-xl font-serif font-black tracking-tighter cursor-pointer hover:text-rebel-red transition-colors"
        >
          朴烈
        </div>
        <div className="flex gap-6 text-sm font-bold uppercase tracking-widest text-gray-400">
          <button onClick={() => handleNavigate(Section.BIOGRAPHY)} className="hover:text-white transition-colors">Biography</button>
          <button onClick={() => handleNavigate(Section.CHAT)} className="hover:text-rebel-red transition-colors text-rebel-red">AI Dialogue</button>
        </div>
      </nav>

      <div ref={heroRef}>
        <Hero onNavigate={handleNavigate} />
      </div>

      <div ref={bioRef} className="container mx-auto px-4">
        <PoemCard />
        <Timeline />
      </div>

      <div className="w-full bg-gradient-to-b from-rebel-black to-stone-900 py-24">
        <div ref={chatRef} className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-white mb-4">대화 (Dialogue)</h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              시공간을 넘어 박열과 직접 대화해보세요. <br/>
              그의 사상, 투쟁, 그리고 사랑에 대해 직접 물어볼 수 있습니다.
            </p>
          </div>
          <ChatInterface />
        </div>
      </div>

      <footer className="py-12 bg-black text-center border-t border-white/10">
        <p className="text-rebel-red font-serif font-bold text-2xl mb-4">朴烈</p>
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} Memorial App. Remembering the Spirit of Resistance.
        </p>
        <p className="text-gray-700 text-xs mt-2">
          Powered by Gemini API
        </p>
      </footer>
    </div>
  );
};

export default App;