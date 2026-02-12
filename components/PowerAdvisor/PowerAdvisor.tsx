
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const PowerAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `User wants to calculate power needs for a generator. 
        Context: You are a "Power Load Advisor" for Super Power Systems, an authorized Mahindra Powerol dealer. 
        Brand Identity: Bold, Professional, High-Energy (Red and Blue colors).
        User query: "${userMsg}"
        Task: Estimate kVA needs. Recommend Mahindra generators (15-625 kVA). Focus on ROI and reliability.`,
      });

      setMessages(prev => [...prev, { role: 'model', text: response.text || "Connection lost. Please call our hotline." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Service error. Please try again or call us directly." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      {/* Red Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-red-600 text-white w-16 h-16 rounded-full shadow-[0_15px_30px_-5px_rgba(220,38,38,0.5)] flex items-center justify-center hover:bg-red-700 transition-all transform active:scale-90 group"
      >
        {isOpen ? (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
        ) : (
          <div className="relative">
            <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            <span className="absolute -top-1 -right-1 bg-white w-4 h-4 rounded-full border-4 border-red-600 animate-ping"></span>
          </div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[350px] md:w-[420px] bg-white rounded-3xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border border-gray-100 overflow-hidden flex flex-col h-[600px] animate-in slide-in-from-bottom-8">
          <div className="bg-blue-900 text-white p-6 flex items-center gap-4">
            <div className="bg-red-600 p-2 rounded-xl">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
            </div>
            <div>
              <h3 className="font-black text-lg uppercase tracking-tight leading-none mb-1">Power Advisor</h3>
              <p className="text-xs font-bold text-red-400 uppercase tracking-widest">AI Solution Engine</p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
            {messages.length === 0 && (
              <div className="text-center py-16 px-6">
                <div className="bg-white w-20 h-20 rounded-3xl shadow-sm flex items-center justify-center mx-auto mb-6">
                   <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                </div>
                <h4 className="text-blue-900 font-black mb-2 uppercase text-sm">Welcome to Super Power AI</h4>
                <p className="text-gray-500 text-sm font-medium">List your equipment (e.g., 2 Lifts, 50 Lights, 10 PCs) and I'll calculate the perfect Mahindra Generator for you.</p>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-5 py-3 text-sm font-medium shadow-sm leading-relaxed ${
                  m.role === 'user' ? 'bg-red-600 text-white rounded-tr-none' : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-none px-5 py-4 shadow-sm">
                  <div className="flex space-x-2">
                    <div className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce"></div>
                    <div className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce delay-150"></div>
                    <div className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce delay-300"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 bg-white border-t border-gray-100">
            <div className="flex gap-3">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Message Advisor..."
                className="flex-1 bg-gray-100 border-none rounded-xl px-5 py-3 text-sm font-bold focus:ring-2 focus:ring-red-600 outline-none transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={loading}
                className="bg-red-600 text-white p-3 rounded-xl hover:bg-red-700 disabled:opacity-50 transition-colors shadow-lg active:scale-90"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PowerAdvisor;
