import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Settings as SettingsIcon, // Renamed to avoid conflict
  LogOut, 
  ShieldCheck, 
  Bell, 
  CreditCard, 
  ChevronRight, 
  UserCircle, 
  Zap, 
  Award, 
  History, 
  Camera, 
  MessageSquare, 
  HelpCircle
} from 'lucide-react';

export default function Dashboard({ onLogout }) {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);
  
  const userName = localStorage.getItem('userName') || "Pallavi Sahu";
  const userEmail = localStorage.getItem('userEmail') || "sahupallavi9936@gmail.com";
  const userPhoto = localStorage.getItem('userPhoto');

  const confirmLogout = () => {
    localStorage.clear();
    onLogout();
    navigate('/auth');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-32 animate-in fade-in duration-500 font-sans">
      
      {/* --- TOP NAV --- */}
      <div className="flex items-center justify-between p-6 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2.5 bg-slate-50 rounded-xl text-slate-600 active:scale-90 transition-all"
        >
          <ArrowLeft size={20} strokeWidth={2.5} />
        </button>

        <h1 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em]">Profile Hub</h1>
        
        {/* FIXED: Removed nested button, using Link directly for the Settings button */}
        <Link 
          to="/settings" 
          className="p-2.5 bg-slate-50 rounded-xl text-slate-400 active:scale-90 transition-all hover:bg-slate-100 flex items-center justify-center"
        >
          <SettingsIcon size={20} />
        </Link>
      </div>

      <div className="p-6 space-y-8">
        
        {/* --- 1. CENTERED PROFILE CARD --- */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <div className="w-28 h-28 bg-white rounded-[2.5rem] p-1 shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden">
              <div className="w-full h-full rounded-[2.2rem] overflow-hidden bg-slate-50 flex items-center justify-center">
                {userPhoto ? (
                  <img src={userPhoto} alt="U" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                ) : (
                  <UserCircle size={60} className="text-slate-300" />
                )}
              </div>
            </div>
            <div className="absolute bottom-1 right-1 bg-green-500 p-2 rounded-2xl border-4 border-white shadow-lg">
              <ShieldCheck size={16} className="text-white" />
            </div>
          </div>
          
          <div className="px-4">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-none uppercase">
              {userName}
            </h2>
            <p className="text-xs font-bold text-slate-400 mt-2 break-all opacity-80">
              {userEmail}
            </p>
          </div>
        </div>

        {/* --- 2. STATS GRID --- */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Scans", val: "42", icon: <Camera size={14}/>, color: "bg-blue-50 text-blue-600" },
            { label: "Health", val: "98%", icon: <Zap size={14}/>, color: "bg-orange-50 text-orange-600" },
            { label: "Level", val: "12", icon: <Award size={14}/>, color: "bg-purple-50 text-purple-600" },
          ].map((s, i) => (
            <div key={i} className="bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm transition-transform active:scale-95">
              <div className={`${s.color} w-9 h-9 rounded-2xl flex items-center justify-center mx-auto mb-2`}>
                {s.icon}
              </div>
              <p className="text-lg font-black text-slate-900 leading-none">{s.val}</p>
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* --- 3. MENU SECTION --- */}
        <div className="space-y-4">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] ml-2">Preferences</p>
          <div className="bg-white rounded-[2.5rem] p-3 shadow-sm border border-slate-100 divide-y divide-slate-50">
            {[
              { icon: <History size={18} />, label: "Diagnosis History", color: "text-green-600", bg: "bg-green-50" },
              { icon: <Bell size={18} />, label: "Smart Notifications", color: "text-blue-600", bg: "bg-blue-50" },
              { icon: <CreditCard size={18} />, label: "Payment Methods", color: "text-purple-600", bg: "bg-purple-50" },
              { icon: <HelpCircle size={18} />, label: "Help & Support", color: "text-slate-500", bg: "bg-slate-100" },
            ].map((item, idx) => (
              <button key={idx} className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-all first:rounded-t-[2rem] last:rounded-b-[2rem] group">
                <div className="flex items-center gap-4">
                  <div className={`${item.bg} ${item.color} p-2.5 rounded-2xl shadow-sm`}>{item.icon}</div>
                  <span className="font-bold text-slate-700 text-sm tracking-tight">{item.label}</span>
                </div>
                <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
              </button>
            ))}
          </div>
        </div>

        {/* --- 4. LOGOUT --- */}
        <button 
          onClick={() => setShowConfirm(true)}
          className="w-full bg-red-50 text-red-500 p-6 rounded-[2.2rem] font-black text-xs uppercase tracking-[0.2em] border border-red-100 active:scale-95 transition-all flex items-center justify-center gap-3 shadow-sm"
        >
          <LogOut size={18} strokeWidth={3} />
          Sign Out Account
        </button>

      </div>

      {/* --- MODAL --- */}
      {showConfirm && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowConfirm(false)} />
          <div className="relative bg-white rounded-[3rem] p-10 w-full max-w-[340px] shadow-2xl animate-in zoom-in-95">
            <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <LogOut size={36} className="text-red-500" />
            </div>
            <h2 className="text-xl font-black text-slate-900 text-center uppercase tracking-tight">Logout?</h2>
            <p className="text-slate-400 text-[10px] font-black text-center mt-3 mb-8 uppercase tracking-widest leading-loose">End your secure session now?</p>
            <div className="flex flex-col gap-3">
              <button onClick={confirmLogout} className="w-full bg-red-500 text-white py-5 rounded-3xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-red-100 active:scale-95">Yes, Logout</button>
              <button onClick={() => setShowConfirm(false)} className="w-full bg-slate-100 text-slate-400 py-5 rounded-3xl font-black text-[10px] uppercase tracking-widest active:scale-95">Stay here</button>
            </div>
          </div>
        </div>
      )}

      <p className="text-center text-[8px] font-black text-slate-200 uppercase tracking-[0.6em] mt-4">Agroguardian Security</p>
    </div>
  );
}