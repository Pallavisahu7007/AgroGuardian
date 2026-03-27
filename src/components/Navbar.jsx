import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, LogOut, User as UserIcon, X } from 'lucide-react';
import logo from '../assets/logo.png'; 

export default function Navbar({ onLogout }) {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);
  
  const userPhoto = localStorage.getItem('userPhoto');
  const userName = localStorage.getItem('userName') || "Farmer";

  const confirmLogout = () => {
    localStorage.clear(); // Ensure all local data is wiped
    onLogout();
    navigate('/auth');
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md p-3 flex justify-between items-center sticky top-0 z-[100] border-b border-slate-100 shadow-sm">
      
      {/* Brand Section */}
      <Link to="/" className="flex items-center gap-2 active:scale-95 transition-transform">
        <img src={logo} alt="Logo" className="h-9 w-9 object-contain" />
        <span className="font-black text-slate-900 text-sm uppercase tracking-tighter">Agroguardian</span>
      </Link>
      
      <div className="flex gap-3 items-center">
       
        
        {/* Profile Avatar */}
        <div 
          onClick={() => navigate('/dashboard')} 
          className="w-9 h-9 rounded-full border-2 border-slate-100 overflow-hidden cursor-pointer active:scale-90 transition-all shadow-sm"
        >
          {userPhoto ? (
            <img src={userPhoto} referrerPolicy="no-referrer" alt="User" className="w-full h-full object-cover" />
          ) : (
            <div className="bg-slate-100 w-full h-full flex items-center justify-center">
               <UserIcon size={16} className="text-slate-400"/>
            </div>
          )}
        </div>

        {/* --- RED LOGOUT BUTTON --- */}
        <button 
          onClick={() => setShowConfirm(true)} 
          className="p-2.5 text-red-500 bg-red-50 rounded-full active:scale-90 transition-all border border-red-100 shadow-sm shadow-red-50"
        >
          <LogOut size={18} strokeWidth={2.5}/>
        </button>
      </div>

      {/* --- LOGOUT CONFIRMATION MODAL (CENTERED) --- */}
      {showConfirm && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 animate-in fade-in duration-300">
          
          {/* Backdrop with click-to-close */}
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setShowConfirm(false)}
          />

          {/* Centered Content Card */}
          <div className="relative bg-white rounded-[2.5rem] p-8 w-full max-w-[340px] shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 bg-red-50 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 shadow-inner">
              <LogOut size={32} className="text-red-500" />
            </div>
            
            <h2 className="text-xl font-black text-slate-900 text-center uppercase tracking-tight leading-none">Logging Out?</h2>
            <p className="text-slate-400 text-[10px] font-black text-center mt-3 mb-8 uppercase tracking-[0.2em] leading-relaxed px-2">
              Are you sure you want to end your session?
            </p>
            
            <div className="flex flex-col gap-3">
              <button 
                onClick={confirmLogout}
                className="w-full bg-red-500 text-white py-4.5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-red-100 active:scale-95 transition-all"
              >
                Yes, Logout
              </button>
              <button 
                onClick={() => setShowConfirm(false)}
                className="w-full bg-slate-50 text-slate-400 py-4.5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] active:scale-95 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}