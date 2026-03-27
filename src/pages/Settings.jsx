import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, User, Bell, ShieldCheck, Moon, 
  Globe, Save, Edit3, CheckCircle2, ChevronRight,
  Trash2, Info
} from 'lucide-react';

export default function Settings() {
  const navigate = useNavigate();
  
  // --- LOAD INITIAL STATE ---
  const [name, setName] = useState(localStorage.getItem('userName') || "Pallavi Sahu");
  const [isEditing, setIsEditing] = useState(false);
  const [savedNotify, setSavedNotify] = useState(false);

  // Load theme from localStorage
  const [isDarkMode, setIsDarkMode] = useState(localStorage.getItem('theme') === 'dark');

  // --- HANDLERS ---
  const handleSaveName = () => {
    localStorage.setItem('userName', name);
    setIsEditing(false);
    triggerToast();
  };

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    triggerToast();
  };

  const triggerToast = () => {
    setSavedNotify(true);
    setTimeout(() => setSavedNotify(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-900 pb-20 animate-in slide-in-from-bottom-4 duration-500 font-sans transition-colors">
      
      {/* --- FIXED HEADER --- */}
      <div className="flex items-center justify-between p-6 bg-white dark:bg-slate-800 sticky top-0 z-50 border-b border-slate-100 dark:border-slate-700 shadow-sm">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2.5 bg-slate-50 dark:bg-slate-700 rounded-xl text-slate-600 dark:text-slate-200 active:scale-90 transition-all"
        >
          <ArrowLeft size={20} strokeWidth={2.5} />
        </button>
        <h1 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-[0.2em]">App Settings</h1>
        <div className="w-10"></div> 
      </div>

      <div className="p-6 space-y-8">
        
        {/* --- SECTION: PROFILE --- */}
        <div className="space-y-4">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Personal Identity</p>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-50 dark:bg-blue-900/30 p-2 rounded-xl text-blue-600 dark:text-blue-400">
                  <User size={18} />
                </div>
                <span className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-tight">Display Name</span>
              </div>
              {!isEditing ? (
                <button onClick={() => setIsEditing(true)} className="text-blue-500 font-bold text-[10px] uppercase">Edit</button>
              ) : (
                <button onClick={handleSaveName} className="text-green-500 flex items-center gap-1 font-black text-[10px] uppercase">
                  <CheckCircle2 size={16} /> Save
                </button>
              )}
            </div>

            {isEditing ? (
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                className="w-full p-4 bg-slate-50 dark:bg-slate-700 rounded-2xl border-2 border-blue-100 dark:border-blue-900 outline-none text-sm font-bold text-slate-700 dark:text-white"
                autoFocus
              />
            ) : (
              <p className="text-lg font-black text-slate-900 dark:text-white px-1 tracking-tight">{name}</p>
            )}
          </div>
        </div>

        {/* --- SECTION: PREFERENCES --- */}
        <div className="space-y-4">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Preferences</p>
          <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-2 border border-slate-100 dark:border-slate-700 shadow-sm">
            
            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <div className="bg-slate-100 dark:bg-slate-700 p-2.5 rounded-2xl text-slate-600 dark:text-yellow-400">
                  <Moon size={18} />
                </div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-tight">Dark Mode</span>
              </div>
              <button 
                onClick={toggleDarkMode}
                className={`w-12 h-6 rounded-full transition-all relative shadow-inner ${isDarkMode ? 'bg-green-500' : 'bg-slate-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-md transition-all ${isDarkMode ? 'left-7' : 'left-1'}`} />
              </button>
            </div>

            {/* Language Selection */}
            <button className="w-full flex items-center justify-between p-4 group">
              <div className="flex items-center gap-4">
                <div className="bg-slate-100 dark:bg-slate-700 p-2.5 rounded-2xl text-slate-400">
                  <Globe size={18} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase leading-none">Language</p>
                  <p className="text-[9px] font-black text-slate-400 uppercase mt-1">English (IN)</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* --- SECTION: DANGER ZONE --- */}
        <div className="space-y-4 pt-4">
           <p className="text-[10px] font-black text-red-400 uppercase tracking-widest ml-2">Danger Zone</p>
           <button className="w-full bg-red-50 dark:bg-red-900/10 p-5 rounded-[2rem] border border-red-100 dark:border-red-900/30 flex items-center gap-4 active:scale-95 transition-all group">
             <div className="bg-white dark:bg-slate-800 p-2 rounded-xl text-red-500 shadow-sm">
               <Trash2 size={18} />
             </div>
             <div className="text-left">
               <p className="text-xs font-black text-red-600 uppercase leading-none">Clear Cache</p>
               <p className="text-[9px] text-red-400 font-bold mt-1 uppercase">Deletes temporary scan data</p>
             </div>
           </button>
        </div>

      </div>

      {/* --- SUCCESS TOAST --- */}
      {savedNotify && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-full flex items-center gap-3 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300 z-[100]">
          <CheckCircle2 size={16} className="text-green-400" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">Config Saved</span>
        </div>
      )}

      {/* VERSION INFO */}
      <div className="flex flex-col items-center gap-2 mt-8 opacity-20">
        <div className="h-[1px] w-12 bg-slate-400" />
        <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.5em]">Agroguardian 2.0.4</p>
      </div>

    </div>
  );
}