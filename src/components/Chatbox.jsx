import React, { useState, useEffect, useRef } from 'react';
import { Send, User, X, MessageCircle, Minimize2 } from 'lucide-react';

export default function Chatbox({ isOpen, onClose }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: "I'm AgroGuardian AI. Ask me anything about your crops! (English/Hindi)", time: "Now" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // --- SMART ONE-LINE RESPONSE LOGIC ---
  const getSmartResponse = (query) => {
    const q = query.toLowerCase();
    
    // Hindi Responses
    if (q.includes("paani") || q.includes("water") || q.includes("sinchai")) 
      return "मिट्टी की नमी जांचें; केवल तभी पानी दें जब ऊपरी परत सूखी हो। (Check soil moisture; water only when the top layer is dry.)";
    
    if (q.includes("keeda") || q.includes("pesticide") || q.includes("insect")) 
      return "कीड़ों के लिए नीम के तेल (Neem Oil) का छिड़काव करें, यह सुरक्षित और असरदार है। (Use Neem Oil spray for insects; it is safe and effective.)";
    
    if (q.includes("khad") || q.includes("fertilizer") || q.includes("urea")) 
      return "मिट्टी परीक्षण के बाद ही खाद डालें, NPK 19:19:19 विकास के लिए अच्छा है। (Apply fertilizer after soil test; NPK 19:19:19 is good for growth.)";

    if (q.includes("yellow") || q.includes("pila")) 
      return "पत्तियों का पीला होना नाइट्रोजन की कमी या ज्यादा पानी का संकेत है। (Yellow leaves indicate Nitrogen deficiency or over-watering.)";

    // English Responses
    if (q.includes("weather")) 
      return "Current conditions are clear. High humidity might cause fungus, stay alert!";
    
    if (q.includes("hi") || q.includes("hello") || q.includes("namaste")) 
      return "Namaste! How can I help with your farm today? (नमस्ते! मैं आपकी कैसे मदद कर सकता हूँ?)";

    return "I am analyzing this. Please check our 'AgroShop' for specific medicine recommendations. (मैं इसकी जांच कर रहा हूं। कृपया दवा के लिए 'AgroShop' देखें।)";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), type: 'user', text: input, time: "Now" };
    setMessages([...messages, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        text: getSmartResponse(userMsg.text),
        time: "Now"
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-24 right-6 left-6 z-[500] sm:left-auto sm:w-96 animate-in slide-in-from-bottom-10 duration-500 font-sans">
      <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 flex flex-col h-[500px] overflow-hidden">
        
        {/* --- HEADER --- */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg shadow-green-900/20">
              <MessageCircle size={20} fill="currentColor" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest leading-none mb-1">Agro Bot</p>
              <p className="text-[8px] font-bold text-green-400 uppercase tracking-widest">Expert Assistant</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
            <Minimize2 size={20} />
          </button>
        </div>

        {/* --- MESSAGES --- */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-4 rounded-2xl text-sm font-bold shadow-sm leading-relaxed ${
                msg.type === 'user' 
                ? 'bg-green-600 text-white rounded-tr-none' 
                : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-1 p-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>

        {/* --- INPUT --- */}
        <div className="p-4 bg-white border-t border-slate-50">
          <div className="flex items-center gap-2 bg-slate-100 rounded-2xl p-2 pr-1 border border-transparent focus-within:border-green-200 transition-all">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask: 'Yellow leaves' or 'Paani kab de'..."
              className="flex-1 bg-transparent border-none outline-none text-xs font-bold text-slate-700 px-2 py-2"
            />
            <button 
              onClick={handleSend}
              className="bg-slate-900 text-white p-3 rounded-xl active:scale-90 transition-all shadow-md"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}