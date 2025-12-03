import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import { sendMessageToParkYeol } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: '반갑네. 나는 박열일세. 자네는 21세기의 조선인인가? 무엇이 궁금한가? 나의 투쟁? 아니면 후미코와의 이야기?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
      // Focus input on mount for better UX
      inputRef.current?.focus();
  }, []);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Create a placeholder for the bot response
      const botMessageId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, {
        id: botMessageId,
        role: 'model',
        text: '',
        isStreaming: true
      }]);

      const stream = await sendMessageToParkYeol(userMessage.text);
      
      let fullText = '';
      
      for await (const chunk of stream) {
        fullText += chunk;
        setMessages(prev => prev.map(msg => 
          msg.id === botMessageId 
            ? { ...msg, text: fullText } 
            : msg
        ));
      }
      
      // Finalize message
      setMessages(prev => prev.map(msg => 
        msg.id === botMessageId 
          ? { ...msg, isStreaming: false } 
          : msg
      ));

    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: "미안하네. 잠시 생각이 엉켰어. 다시 물어봐주겠나? (API 연결 오류)",
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-stone-900 rounded-xl overflow-hidden border border-stone-800 shadow-2xl flex flex-col h-[600px] md:h-[700px]">
      {/* Chat Header */}
      <div className="bg-rebel-red p-4 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-stone-900 flex items-center justify-center border-2 border-white">
          <span className="text-2xl font-serif text-white">朴</span>
        </div>
        <div>
          <h3 className="font-bold text-white text-lg">박열 (Park Yeol)</h3>
          <p className="text-rebel-black text-xs font-semibold opacity-80">AI Persona • Anarchist Leader</p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-950/50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-[85%] md:max-w-[70%] gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              {/* Avatar */}
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                msg.role === 'user' ? 'bg-gray-700' : 'bg-stone-800 border border-rebel-red'
              }`}>
                {msg.role === 'user' ? <User size={16} /> : <span className="font-serif font-bold text-rebel-red">朴</span>}
              </div>

              {/* Bubble */}
              <div className={`p-4 rounded-2xl text-sm md:text-base leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-gray-800 text-white rounded-tr-none' 
                  : 'bg-stone-900 border border-stone-800 text-gray-200 rounded-tl-none shadow-md'
              }`}>
                {msg.text}
                {msg.isStreaming && (
                  <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-rebel-red animate-pulse"/>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-stone-900 border-t border-stone-800">
        <form onSubmit={handleSend} className="flex gap-2 relative">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="독립 운동에 대해 물어보세요..."
            className="flex-1 bg-black/30 border border-stone-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rebel-red transition-colors placeholder-gray-600"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-rebel-red hover:bg-red-700 text-white p-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
          </button>
        </form>
        <p className="text-center text-xs text-gray-600 mt-2">
           AI는 역사적 사실을 기반으로 재구성되었으나, 부정확한 정보가 포함될 수 있습니다.
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;